/* PyForge — Block Renderers (Prose, Code, Table, Predict & Local Lab) */

export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function formatInlineBackticks(text) {
  return escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");
}

export function renderTranscript(text, echoes) {
  if (!echoes?.length) return escapeHtml(text);
  // Python offsets count code points, not UTF-16 code units.
  const chars = Array.from(text);
  let start = 0;
  let output = "";
  for (const [pos, echo] of echoes) {
    output += escapeHtml(chars.slice(start, pos).join(""));
    output += `<span class="console-echo">${escapeHtml(echo)}</span>`;
    start = pos + Array.from(echo).length;
  }
  return output + escapeHtml(chars.slice(start).join(""));
}

export function renderInputForm(prompt, ui, snippetIdx = null) {
  const isConsole = snippetIdx === null;
  const id = isConsole ? "console-live-input" : `snippet-input-${snippetIdx}`;
  return `<form ${isConsole ? 'id="console-input-form"' : `data-snippet-form="${snippetIdx}"`} class="console-input-row">
    <label class="console-prompt" for="${id}">${escapeHtml(prompt || "input():")}</label>
    <input id="${id}" type="text" class="console-live-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${escapeHtml(ui.typeInputPlaceholder)}">
    <button type="submit" class="toolbar-btn">${escapeHtml(ui.send)}</button>
  </form>`;
}

export function renderSingleBlock(lesson, block, idx, ctx) {
  const { snippetOutputs, predictAnswers, labsDone, ui = {} } = ctx;

  if (block.type === "p") {
    return `<p>${block.html}</p>`;
  }

  if (block.type === "code") {
    const savedOut = snippetOutputs[`${lesson.id}:${idx}`];
    const hasText = Boolean(savedOut && savedOut.text);
    const outClass = hasText
      ? `code-block-out${savedOut.state === "error" ? " error" : savedOut.state === "pending" ? " pending" : ""}`
      : "code-block-out hidden";
    const outText = hasText ? renderTranscript(savedOut.text, savedOut.echoes) : "";
    const plotsHtml =
      savedOut && savedOut.images && savedOut.images.length
        ? `<div id="code-plots-${idx}" class="code-block-plots">${savedOut.images
            .map((src) => `<img class="code-block-plot-img" src="${src}" alt="Example plot">`)
            .join("")}</div>`
        : `<div id="code-plots-${idx}" class="code-block-plots hidden"></div>`;
    return `
      <div class="code-block">
        <pre class="code-block-pre">${escapeHtml(block.code)}</pre>
        <div class="code-block-actions">
          <button class="code-try-btn" data-try-block="${idx}" title="${escapeHtml(ui.tryTitle || "Open this example in Playground")}">${escapeHtml(ui.tryBtn || "Try")}</button>
          <button class="code-run-btn" ${savedOut?.state === "pending" ? "disabled" : ""} data-run-block="${idx}">${escapeHtml(ui.run || "Run")}</button>
        </div>
        <pre id="code-out-${idx}" class="${outClass}">${outText}</pre>
        ${savedOut?.state === "waiting" ? renderInputForm(savedOut.prompt, ui, idx) : ""}
        ${plotsHtml}
      </div>`;
  }

  if (block.type === "syntax") {
    const tag = escapeHtml(ui.syntaxCardTag || "Syntax");
    const titleHtml = block.title ? `<span class="syntax-card-title">${escapeHtml(block.title)}</span>` : "";
    const itemsHtml = (block.items || []).length
      ? `<dl class="syntax-card-parts">${block.items
          .map(
            ([part, desc]) =>
              `<div class="syntax-card-row"><dt><code>${escapeHtml(part)}</code></dt><dd>${formatInlineBackticks(desc)}</dd></div>`
          )
          .join("")}</dl>`
      : "";
    return `
      <div class="syntax-card">
        <div class="syntax-card-head">
          <span class="syntax-card-tag">${tag}</span>
          ${titleHtml}
        </div>
        <pre class="syntax-card-code">${escapeHtml(block.code)}</pre>
        ${itemsHtml}
      </div>`;
  }

  if (block.type === "table") {
    const ths = block.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
    const trs = block.rows
      .map(
        (row) =>
          `<tr>${row
            .map((cell, ci) => `<td class="${ci === row.length - 1 ? "desc" : ""}">${escapeHtml(cell)}</td>`)
            .join("")}</tr>`
      )
      .join("");
    return `<table class="clean-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
  }

  if (block.type === "predict") {
    const key = `${lesson.id}:${idx}`;
    const chosen = predictAnswers[key];
    const answered = chosen !== undefined;
    const codeHtml = block.code ? `<pre class="predict-code">${escapeHtml(block.code)}</pre>` : "";
    const optsHtml = block.options
      .map((opt, oi) => {
        let cls = "predict-opt";
        if (answered) {
          if (oi === block.correctIndex) cls += " correct";
          else if (oi === chosen) cls += " wrong";
        }
        return `<button class="${cls}" data-predict-idx="${idx}" data-opt-idx="${oi}" ${answered ? "disabled" : ""}>${escapeHtml(opt)}</button>`;
      })
      .join("");
    const feedbackHtml = answered ? `
      <p class="predict-feedback" role="status">
        <strong>${escapeHtml(chosen === block.correctIndex ? ui.correctPrediction : ui.wrongPrediction)}</strong>
        ${block.explanation}
      </p>
      <button class="lesson-expand-btn" data-retry-predict="${idx}">${escapeHtml(ui.retryPrediction)}</button>` : "";
    return `
      <div class="predict-block">
        <div class="predict-question">${formatInlineBackticks(block.question)}</div>
        ${codeHtml}
        <div class="predict-options">${optsHtml}</div>
        ${feedbackHtml}
      </div>`;
  }

  if (block.type === "lab") {
    const labId = block.id || `lab-${idx}`;
    const isDone = Boolean(labsDone && labsDone[labId]);
    const introHtml = block.intro ? `<p class="lab-intro">${block.intro}</p>` : "";
    const copyLabel = escapeHtml(ui.copy || "Copy");
    const expectLabel = escapeHtml(ui.expectedLabel || "Expected:");
    const stepsHtml = (block.steps || [])
      .map((step, sidx) => {
        const cmdHtml = step.cmd
          ? `<div class="lab-cmd-row">
              <pre class="lab-cmd-pre">${escapeHtml(step.cmd)}</pre>
              <button type="button" class="lab-copy-btn" data-lab-copy="${escapeHtml(step.cmd)}">${copyLabel}</button>
            </div>`
          : "";
        const expectHtml = step.expect
          ? `<div class="lab-expect"><span class="lab-expect-label">${expectLabel}</span> <code>${escapeHtml(step.expect)}</code></div>`
          : "";
        return `
          <div class="lab-step">
            <div class="lab-step-num">${sidx + 1}</div>
            <div class="lab-step-body">
              <div class="lab-step-text">${step.text}</div>
              ${cmdHtml}
              ${expectHtml}
            </div>
          </div>`;
      })
      .join("");

    return `
      <div class="lab-block ${isDone ? "done" : ""}">
        <div class="lab-head">
          <span class="lab-tag">${escapeHtml(ui.localLabTag || "Local Terminal Lab")}</span>
          <span class="lab-title">${escapeHtml(block.title || ui.localLabFallbackTitle || "Hands-on Practice")}</span>
        </div>
        ${introHtml}
        <div class="lab-steps">${stepsHtml}</div>
        <label class="lab-complete-row">
          <input type="checkbox" class="lab-checkbox" data-lab-check="${escapeHtml(labId)}" ${isDone ? "checked" : ""}>
          <span>${escapeHtml(isDone ? ui.localLabDone || "Completed locally (counted toward progress)" : ui.localLabMarkDone || "Mark this local lab completed")}</span>
        </label>
      </div>`;
  }

  return "";
}
