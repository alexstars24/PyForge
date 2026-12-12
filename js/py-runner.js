/* Main-thread controller for the Pyodide Web Worker */

// Time limits apply only to executing the learner's code. The clock starts when the
// worker reports "started", i.e. after any packages (numpy, matplotlib, ...) finish loading.
const RUN_LIMIT_MS = 15000;
const TRACE_LIMIT_MS = 10000;
const CHECK_LIMIT_PER_TEST_MS = 4000;
const CHECK_LIMIT_MIN_MS = 12000;

function timeoutError(ms) {
  const seconds = Math.round(ms / 1000);
  const err = new Error(
    `Stopped after ${seconds} seconds because your code was still running. ` +
      "The most common cause is a loop whose condition never becomes False. " +
      "Python has been restarted."
  );
  err.name = "TimeoutError";
  return err;
}

export class PyRunner {
  constructor(onStatusChange) {
    this.onStatusChange = onStatusChange || (() => {});
    this.worker = null;
    this.ready = false;
    this.reqId = 0;
    this.activeRuns = 0;
    this.pending = new Map();
    this._spawn();
  }

  _spawn() {
    this.ready = false;
    this.activeRuns = 0;
    this.onStatusChange("loading", "Loading Python…");
    this.worker = new Worker("./js/py-worker.js");

    this.worker.onmessage = (event) => {
      const msg = event.data;
      if (msg.type === "ready") {
        this.ready = true;
        this.onStatusChange("ready", "Python 3.12 ready");
        return;
      }
      if (msg.type === "init-error") {
        this.ready = false;
        this.onStatusChange("error", "Failed to load Python");
        this._rejectAll(new Error(msg.message));
        return;
      }
      const entry = this.pending.get(msg.id);
      if (!entry) return;

      if (msg.type === "status") {
        this.onStatusChange("running", msg.text);
        return;
      }
      if (msg.type === "started") {
        if (entry.label) this.onStatusChange("running", entry.label);
        if (entry.limitMs) {
          entry.timer = setTimeout(() => this._onTimeout(msg.id), entry.limitMs);
        }
        return;
      }

      this.pending.delete(msg.id);
      clearTimeout(entry.timer);
      if (msg.type === "error") {
        entry.reject(new Error(msg.message));
      } else {
        entry.resolve(msg);
      }
    };

    this.worker.onerror = (err) => {
      this.activeRuns = 0;
      this.onStatusChange("error", "Worker error");
      this._rejectAll(new Error(err.message || "Worker crashed"));
    };
  }

  _rejectAll(error) {
    for (const [, p] of this.pending) {
      clearTimeout(p.timer);
      p.reject(error);
    }
    this.pending.clear();
  }

  _restart(error) {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.activeRuns = 0;
    this._rejectAll(error);
    this._spawn();
  }

  _onTimeout(id) {
    const entry = this.pending.get(id);
    if (!entry) return;
    this.pending.delete(id);
    entry.reject(timeoutError(entry.limitMs));
    this._restart(new Error("Python was restarted after a time limit."));
  }

  _send(payload, { limitMs = 0, label = "" } = {}) {
    return new Promise((resolve, reject) => {
      if (!this.ready) {
        reject(new Error("Python runtime is still loading. Please wait a moment."));
        return;
      }
      const id = ++this.reqId;
      this.pending.set(id, { resolve, reject, limitMs, label, timer: null });
      this.worker.postMessage({ id, ...payload });
    });
  }

  async _withStatus(label, fn) {
    this.activeRuns++;
    this.onStatusChange("running", label);
    try {
      return await fn();
    } finally {
      this.activeRuns = Math.max(0, this.activeRuns - 1);
      if (this.ready && this.activeRuns === 0) {
        this.onStatusChange("ready", "Python 3.12 ready");
      }
    }
  }

  async lint(code) {
    if (!this.ready) return [];
    try {
      const res = await this._send({ type: "lint", code });
      return res.diagnostics || [];
    } catch {
      return [];
    }
  }

  async run(code, inputs = [], files = null, options = {}) {
    const label = "Running…";
    return this._withStatus(label, async () => {
      const res = await this._send(
        {
          type: "run",
          code,
          inputs,
          files,
          interactive: Boolean(options.interactive),
          example: options.example ?? "",
          seed: options.seed ?? null,
        },
        { limitMs: options.timeoutMs ?? RUN_LIMIT_MS, label }
      );
      return res.result;
    });
  }

  async trace(code, inputs = [], files = null, replay = null) {
    const label = "Tracing…";
    return this._withStatus(label, async () => {
      const res = await this._send({ type: "trace", code, inputs, files, replay }, { limitMs: TRACE_LIMIT_MS, label });
      return res.result;
    });
  }

  async check(code, spec) {
    const label = "Testing…";
    const testCount = (spec && spec.tests ? spec.tests.length : 0) || 1;
    const limitMs = Math.max(CHECK_LIMIT_MIN_MS, testCount * CHECK_LIMIT_PER_TEST_MS);
    return this._withStatus(label, async () => {
      const res = await this._send({ type: "check", code, spec }, { limitMs, label });
      return res.result;
    });
  }

  stop() {
    this._restart(new Error("Execution stopped by user."));
  }
}
