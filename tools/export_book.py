#!/usr/bin/env python3
"""Export PyForge lessons into a clean, readable Markdown book for end-to-end review.

Usage (from the project folder):
  python3 tools/export_book.py                          # full book -> my-projects/pyforge-book.md
  python3 tools/export_book.py --stage 2                # only Stage 2 -> my-projects/pyforge-stage2.md
  python3 tools/export_book.py --chapter s2-ch1         # one chapter -> my-projects/pyforge-s2-ch1.md
  python3 tools/export_book.py --chapter s2-ch1 --out - # print to stdout
  python3 tools/export_book.py --no-solutions           # omit reference solutions

Needs: python3 and node.
"""

import argparse
import html
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

NODE_DUMP = r"""
import { pathToFileURL } from "url";
const root = process.argv[1];
const lang = process.argv[2] || "en";
const { LESSONS } = await import(pathToFileURL(root + "/js/lessons/index.js").href);
const { ROADMAP } = await import(pathToFileURL(root + "/js/roadmap.js").href);
if (lang === "zh") {
  const { localizeLesson, localizeRoadmap } = await import(pathToFileURL(root + "/js/i18n/index.js").href);
  const { ZH_BUNDLE } = await import(pathToFileURL(root + "/js/i18n/zh/index.js").href);
  process.stdout.write(JSON.stringify({
    lessons: LESSONS.map((l) => localizeLesson(l, "zh", ZH_BUNDLE)),
    roadmap: localizeRoadmap(ROADMAP, "zh", ZH_BUNDLE),
  }));
} else {
  process.stdout.write(JSON.stringify({ lessons: LESSONS, roadmap: ROADMAP }));
}
"""


def load_data(lang="en"):
    out = subprocess.run(
        ["node", "--input-type=module", "-e", NODE_DUMP, str(ROOT), lang],
        capture_output=True, text=True, check=True,
    )
    return json.loads(out.stdout)


def html_to_md(text):
    if not text:
        return ""
    s = text
    s = re.sub(r"<br\s*/?>", "\n", s, flags=re.I)
    s = re.sub(r"<pre>(.*?)</pre>", lambda m: "\n```python\n" + m.group(1) + "\n```\n", s, flags=re.S | re.I)
    s = re.sub(r"<code>(.*?)</code>", lambda m: "`" + m.group(1) + "`", s, flags=re.S | re.I)
    s = re.sub(r"<strong>(.*?)</strong>", r"**\1**", s, flags=re.S | re.I)
    s = re.sub(r"<em>(.*?)</em>", r"*\1*", s, flags=re.S | re.I)
    s = re.sub(r"<sup>(.*?)</sup>", r"^\1", s, flags=re.S | re.I)
    s = re.sub(r"<[^>]+>", "", s)
    return html.unescape(s).strip()


def render_table(headers, rows):
    lines = [
        "| " + " | ".join(html_to_md(str(h)) for h in headers) + " |",
        "| " + " | ".join("---" for _ in headers) + " |",
    ]
    for row in rows:
        lines.append("| " + " | ".join(html_to_md(str(c)) for c in row) + " |")
    return "\n".join(lines)


def render_task(label, task, include_solutions):
    out = [f"#### {label}: {task['title']}", ""]
    if task.get("prompt"):
        out.append(html_to_md(task["prompt"]))
        out.append("")
    if task.get("specs"):
        out.append("**Requirements**")
        for sp in task["specs"]:
            out.append(f"- {html_to_md(sp)}")
        out.append("")
    if task.get("sampleFiles"):
        out.append("**Preloaded files**")
        for fname, content in task["sampleFiles"].items():
            out.append(f"- `{fname}`:")
            out.append("```text\n" + content.rstrip("\n") + "\n```")
        out.append("")
    if task.get("starterCode"):
        out.append("**Starter code**")
        out.append("```python\n" + task["starterCode"].rstrip("\n") + "\n```\n")
    if task.get("examples"):
        out.append("**Format & Examples**")
        for ex in task["examples"]:
            ex_kind = ex.get("kind")
            inp = ex.get("input")
            exp = str(ex.get("output", ""))
            if ex_kind == "format":
                if "\n" not in exp:
                    out.append(f"- Output format: `{exp}`")
                else:
                    out.append("- Output format:")
                    out.append("```text\n" + exp.rstrip("\n") + "\n```")
            elif ex_kind == "contract":
                if "\n" not in str(inp or "") and "\n" not in exp:
                    out.append(f"- Call: `{inp}` -> Return format: `{exp}`")
                else:
                    out.append(f"- Call: `{inp}`")
                    out.append("```text\n" + exp.rstrip("\n") + "\n```")
            elif task.get("syntax") and not task.get("usesInput"):
                out.append("- Call:")
                out.append("```python\n" + str(inp) + "\n```")
                out.append(f"- Result: `{exp}`")
            elif inp and "\n" not in str(inp) and "\n" not in exp:
                out.append(f"- Sample input: `{inp}` -> Sample output: `{exp}`")
            elif not inp and "\n" not in exp:
                out.append(f"- Output format: `{exp}`")
            else:
                if inp:
                    out.append("- Sample input:")
                    out.append("```text\n" + str(inp).rstrip("\n") + "\n```")
                out.append("- Sample output:")
                out.append("```text\n" + exp.rstrip("\n") + "\n```")
        out.append("")
    if task.get("syntax"):
        out.append("**Syntax example**")
        out.append("```python\n" + task["syntax"] + "\n```")
        if task.get("syntaxInputs"):
            out.append("Sample input:\n```text\n" + "\n".join(task["syntaxInputs"]) + "\n```")
        if "syntaxOutput" in task:
            out.append("Printed output:\n```text\n" + task["syntaxOutput"] + "\n```")
        out.append(html_to_md(task["syntaxNote"]))
        out.append("")
    if task.get("reflection"):
        question, answer = task["reflection"]
        out.append("**After practice:** " + html_to_md(question))
        if include_solutions:
            out.append(html_to_md(answer))
        out.append("")
    if task.get("hints"):
        out.append("**Hints**")
        for i, h in enumerate(task["hints"], 1):
            out.append(f"{i}. {html_to_md(h)}")
        out.append("")
    if include_solutions and task.get("solution"):
        out.append("**Reference solution**")
        out.append("```python\n" + task["solution"]["code"].rstrip("\n") + "\n```")
        for note in task["solution"].get("explain", []):
            out.append(f"- {html_to_md(note)}")
        out.append("")
    return "\n".join(out)


def render_lesson(les, include_solutions):
    out = [f"### {les['number']} {les['title']} (`{les['id']}`)", ""]
    if les.get("pin"):
        out.append(f"> Syntax anchor (shown on Practice): {html_to_md(les['pin'])}")
        out.append("")

    body = les.get("body", [])
    if body:
        pages = [[]]
        for b in body:
            if b["type"] == "break":
                pages.append([])
            else:
                pages[-1].append(b)
        pages = [p for p in pages if p]

        main_pages = les.get("mainPages", len(pages))
        for pidx, page in enumerate(pages, 1):
            if pidx == main_pages + 1:
                out.append(render_task("Practice", les["task"], include_solutions))
                out.append("#### " + les["variant"]["title"])
            number, count = (pidx, main_pages) if pidx <= main_pages else (pidx - main_pages, len(pages) - main_pages)
            if count > 1:
                out.append(f"*(Page {number}/{count})*")
                out.append("")
            for b in page:
                btype = b["type"]
                if btype == "p":
                    out.append(html_to_md(b.get("html", "")))
                    out.append("")
                elif btype == "code":
                    if b.get("files"):
                        for fname, fcontent in b["files"].items():
                            out.append(f"*File `{fname}`:*")
                            out.append("```text\n" + fcontent.rstrip("\n") + "\n```")
                    out.append("```python\n" + b["code"].rstrip("\n") + "\n```\n")
                elif btype == "syntax":
                    out.append(f"**Syntax — {html_to_md(b.get('title', ''))}**")
                    out.append("```python\n" + b["code"].rstrip("\n") + "\n```")
                    for part, desc in b.get("items") or []:
                        out.append(f"- `{part}`: {html_to_md(desc)}")
                    out.append("")
                elif btype == "table":
                    out.append(render_table(b["headers"], b["rows"]))
                    out.append("")
                elif btype == "predict":
                    out.append(f"**Predict:** {html_to_md(b['question'])}")
                    out.append("```python\n" + b["code"].rstrip("\n") + "\n```")
                    for idx, opt in enumerate(b["options"]):
                        mark = " ✓" if idx == b["correctIndex"] else ""
                        out.append(f"- {html_to_md(opt)}{mark}")
                    out.append(f"- *Why:* {html_to_md(b['explanation'])}")
                    out.append("")
                elif btype == "lab":
                    out.append(f"**Local Lab: {html_to_md(b.get('title', 'Hands-on Terminal Lab'))}**")
                    for sidx, step in enumerate(b.get("steps", []), 1):
                        out.append(f"{sidx}. {html_to_md(step.get('text', ''))}")
                        if step.get("cmd"):
                            out.append("   ```bash\n   " + step["cmd"].rstrip("\n") + "\n   ```")
                        if step.get("expect"):
                            out.append(f"   Expected: `{html_to_md(step['expect'])}`")
                    out.append("")
            if pidx < len(pages):
                out.append("---")
                out.append("")

    if les.get("task") and not les.get("mainPages"):
        out.append(render_task("Practice", les["task"], include_solutions))
    if les.get("variant"):
        out.append(render_task("Extra problem", les["variant"], include_solutions))

    return "\n".join(out)


def main():
    parser = argparse.ArgumentParser(description="Export PyForge lessons to readable Markdown.")
    parser.add_argument("--stage", type=int, choices=[1, 2], help="Export only Stage 1 or 2.")
    parser.add_argument("--chapter", help="Export only one chapter id (e.g., ch1, s2-ch1).")
    parser.add_argument("--out", help="Output file path, or '-' for stdout.")
    parser.add_argument("--lang", choices=["en", "zh"], default="en", help="Language to export (en or zh).")
    parser.add_argument("--no-solutions", action="store_true", help="Omit reference solutions.")
    args = parser.parse_args()

    data = load_data(args.lang)
    lessons = data["lessons"]
    roadmap = data["roadmap"]

    stages = [
        (1, "Stage 1 · Python Basics", roadmap["stage1"]),
        (2, "Stage 2 · Intermediate Python (optional)", roadmap["stage2"]),
    ]

    by_chapter = {}
    for les in lessons:
        by_chapter.setdefault(les["chapterId"], []).append(les)

    lines = ["# PyForge — Exported Curriculum", ""]
    matched_any = False

    for stage_num, stage_title, chapters in stages:
        if args.stage and args.stage != stage_num:
            continue
        stage_chunks = []
        for ch in chapters:
            if args.chapter and ch["id"] != args.chapter:
                continue
            ch_lessons = by_chapter.get(ch["id"], [])
            if not ch_lessons:
                continue
            matched_any = True
            label = ch.get("label") or f"Chapter {ch['number']}"
            stage_chunks.append(f"## {label}: {ch['title']} (`{ch['id']}`)\n")
            if ch.get("summary"):
                stage_chunks.append(f"*{ch['summary']}*\n")
            for les in ch_lessons:
                stage_chunks.append(render_lesson(les, not args.no_solutions))
        if stage_chunks:
            lines.append(f"# {stage_title}\n")
            lines.extend(stage_chunks)

    if not matched_any:
        print("No matching chapters found.", file=sys.stderr)
        return 1

    text = "\n".join(lines).rstrip() + "\n"

    if args.out == "-":
        sys.stdout.write(text)
        return 0

    suffix = "-zh" if args.lang == "zh" else ""
    if args.out:
        out_path = Path(args.out)
    elif args.chapter:
        out_path = ROOT / "my-projects" / f"pyforge-{args.chapter}{suffix}.md"
    elif args.stage:
        out_path = ROOT / "my-projects" / f"pyforge-stage{args.stage}{suffix}.md"
    else:
        out_path = ROOT / "my-projects" / f"pyforge-book{suffix}.md"

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(text, encoding="utf-8")
    print(f"Wrote {out_path} ({len(text.splitlines())} lines)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
