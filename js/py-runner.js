/* Main-thread controller for the Pyodide Web Worker */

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
        for (const [, p] of this.pending) {
          p.reject(new Error(msg.message));
        }
        this.pending.clear();
        return;
      }
      const entry = this.pending.get(msg.id);
      if (!entry) return;
      this.pending.delete(msg.id);
      if (msg.type === "error") {
        entry.reject(new Error(msg.message));
      } else {
        entry.resolve(msg);
      }
    };

    this.worker.onerror = (err) => {
      this.activeRuns = 0;
      this.onStatusChange("error", "Worker error");
      for (const [, p] of this.pending) {
        p.reject(new Error(err.message || "Worker crashed"));
      }
      this.pending.clear();
    };
  }

  _send(payload) {
    return new Promise((resolve, reject) => {
      if (!this.ready) {
        reject(new Error("Python runtime is still loading. Please wait a moment."));
        return;
      }
      const id = ++this.reqId;
      this.pending.set(id, { resolve, reject });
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
    return this._withStatus("Running…", async () => {
      const res = await this._send({
        type: "run",
        code,
        inputs,
        files,
        interactive: Boolean(options.interactive),
        seed: options.seed ?? null,
      });
      return res.result;
    });
  }

  async trace(code, inputs = [], files = null) {
    return this._withStatus("Tracing…", async () => {
      const res = await this._send({ type: "trace", code, inputs, files });
      return res.result;
    });
  }

  async check(code, spec) {
    return this._withStatus("Testing…", async () => {
      const res = await this._send({ type: "check", code, spec });
      return res.result;
    });
  }

  stop() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.activeRuns = 0;
    for (const [, p] of this.pending) {
      p.reject(new Error("Execution stopped by user."));
    }
    this.pending.clear();
    this._spawn();
  }
}
