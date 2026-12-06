#!/usr/bin/env python3
"""Verify every PyForge lesson against the same harness the site runs in the browser.

Checks:
  1. every task/variant solution passes its own tests (and AST constraints)
  2. every predict-output check's marked answer matches the code's real output
  3. every inline runnable snippet runs without an error
  4. reading rhythm: formula-aware single-page word budget and zero consecutive prose-only pages
  5. style diagnostics: flags overly long sentences (use --all-style to print all, --strict-style to fail)

Tests or snippets requiring optional scientific packages (numpy, matplotlib, scipy,
astropy, pandas) that are not installed in the active Python environment are reported
as skipped rather than failed.

Usage (from the project folder):  python3 tools/verify.py [--all-style] [--strict-style]
Needs: python3 and node (node only reads the ES-module lesson files).
Exit code 0 when all runnable checks pass, 1 otherwise. The printed counts are the
single source for lesson/test numbers; docs should not repeat them.
"""

import argparse
import html
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

MAX_WORDS_PER_PAGE = 125
MAX_WORDS_PER_SENTENCE = 38
OPTIONAL_PACKAGES = {"numpy", "matplotlib", "scipy", "astropy", "pandas"}

NODE_DUMP = r"""
import fs from "fs";
import { pathToFileURL } from "url";
const root = process.argv[1];
const { LESSONS } = await import(pathToFileURL(root + "/js/lessons/index.js").href);
const src = fs.readFileSync(root + "/js/py-worker.js", "utf8");
const m = src.match(/const HARNESS_CODE = (`[\s\S]*?\n`);/);
const harness = (0, eval)(m[1]);
process.stdout.write(JSON.stringify({ lessons: LESSONS, harness }));
"""

MATH_RE = re.compile(r"\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|(?<!\\)\$[^$\n]+?(?<!\\)\$")
MISSING_MOD_RE = re.compile(r"No module named ['\"]([A-Za-z0-9_]+)")


def load():
    out = subprocess.run(
        ["node", "--input-type=module", "-e", NODE_DUMP, str(ROOT)],
        capture_output=True, text=True, check=True,
    )
    return json.loads(out.stdout)


def plain(fragment):
    return html.unescape(re.sub(r"<[^>]+>", "", fragment)).strip()


def prose_for_counting(fragment):
    """Strip HTML and collapse LaTeX math expressions to a single token each."""
    text = plain(fragment)
    return MATH_RE.sub("MATH", text)


def split_sentences(text):
    """Split prose into approximate sentences while ignoring common abbreviations and decimals."""
    protected = re.sub(r"\b(e\.g|i\.e|vs|Dr|Mr|Ms)\.", r"\1<DOT>", text)
    parts = re.split(r"(?<=[.!?])\s+", protected.strip())
    return [p.replace("<DOT>", ".").strip() for p in parts if p.strip()]


def extract_missing_optional_pkg(val):
    if not val:
        return None
    if isinstance(val, dict):
        text = " ".join(str(v) for v in val.values() if v)
    else:
        text = str(val)
    m = MISSING_MOD_RE.search(text)
    if m:
        top = m.group(1).split(".")[0]
        if top in OPTIONAL_PACKAGES:
            return top
    return None


def main():
    parser = argparse.ArgumentParser(description="Verify PyForge lessons.")
    parser.add_argument("--all-style", action="store_true", help="List every long-sentence notice.")
    parser.add_argument("--strict-style", action="store_true", help="Exit 1 if any long-sentence notice exists.")
    args = parser.parse_args()

    data = load()
    harness_ns = {}
    exec(data["harness"], harness_ns)
    check = harness_ns["pyforge_check"]
    run = harness_ns["pyforge_run"]

    lessons = data["lessons"]
    problems = []
    skipped = []
    missing_pkgs = set()
    long_sentences = []
    n_tasks = n_tests = n_predict = n_snippets = 0

    for les in lessons:
        lid = les["id"]
        for kind in ("task", "variant"):
            task = les.get(kind)
            if not task:
                continue
            n_tasks += 1
            n_tests += len(task["tests"])
            spec = {"tests": task["tests"], "astConstraints": task.get("astConstraints", [])}
            res = json.loads(check(task["solution"]["code"], json.dumps(spec)))
            if not res["allPassed"]:
                failed_rows = [r for r in res["results"] if not r["passed"]]
                row_pkgs = [
                    extract_missing_optional_pkg(r.get("error"))
                    or extract_missing_optional_pkg(r.get("diagnostic"))
                    or extract_missing_optional_pkg(r.get("actual"))
                    for r in failed_rows
                ]
                if failed_rows and all(row_pkgs):
                    missing_pkgs.update(row_pkgs)
                    skipped.append(f"{lid} {kind} (missing {', '.join(sorted(set(row_pkgs)))})")
                else:
                    failed = [r["label"] for r in failed_rows]
                    problems.append(f"{lid} {kind}: solution fails {failed or res.get('constraintError')}")

        # Check reading rhythm: formula-aware page word budget, zero consecutive prose-only pages, long sentences
        pages = [[]]
        for block in les.get("body", []):
            if block["type"] == "break":
                pages.append([])
            else:
                pages[-1].append(block)
        pages = [p for p in pages if p]
        prev_prose_only = False
        for pidx, page in enumerate(pages, 1):
            wc = sum(len(prose_for_counting(b.get("html", "")).split()) for b in page if b["type"] == "p")
            if wc > MAX_WORDS_PER_PAGE:
                problems.append(
                    f"{lid} page {pidx}: {wc} words (exceeds {MAX_WORDS_PER_PAGE}-word single-page budget)"
                )
            prose_only = all(b["type"] == "p" for b in page)
            if prose_only and prev_prose_only:
                problems.append(f"{lid} pages {pidx - 1}-{pidx}: consecutive prose-only pages")
            prev_prose_only = prose_only

            for b in page:
                if b["type"] == "p":
                    for sent in split_sentences(prose_for_counting(b.get("html", ""))):
                        sw = len(sent.split())
                        if sw > MAX_WORDS_PER_SENTENCE:
                            preview = sent[:76] + ("..." if len(sent) > 76 else "")
                            long_sentences.append((sw, f"{lid} p.{pidx} ({sw}w): {preview}"))

        for i, block in enumerate(les.get("body", [])):
            if block["type"] == "predict":
                n_predict += 1
                if block.get("verify") is False:
                    continue
                res = json.loads(run(block["code"]))
                if not res["ok"]:
                    err = res.get("error") or {}
                    pkg = extract_missing_optional_pkg(err.get("message", ""))
                    if err.get("type") == "ModuleNotFoundError" and pkg:
                        missing_pkgs.add(pkg)
                        skipped.append(f"{lid} predict #{i} (missing {pkg})")
                        continue
                got = res["stdout"].strip() if res["ok"] else "Error"
                marked = plain(block["options"][block["correctIndex"]])
                if marked != got and marked not in got.splitlines() and not (got == "Error" and "rror" in marked):
                    problems.append(
                        f"{lid} predict #{i}: marked {marked!r}, real output {got!r} (check the question wording)"
                    )
            elif block["type"] == "code":
                n_snippets += 1
                res = json.loads(
                    run(block["code"], json.dumps(block.get("inputs", [])), json.dumps(block.get("files")))
                )
                if not res["ok"]:
                    err = res.get("error") or {}
                    pkg = extract_missing_optional_pkg(err.get("message", ""))
                    if err.get("type") == "ModuleNotFoundError" and pkg:
                        missing_pkgs.add(pkg)
                        skipped.append(f"{lid} snippet #{i} (missing {pkg})")
                        continue
                    problems.append(f"{lid} snippet #{i}: {err.get('type')}: {err.get('message')}")

    print(
        f"{len(lessons)} lessons · {n_tasks} tasks · {n_tests} tests · "
        f"{n_predict} predict checks · {n_snippets} snippets"
    )
    if skipped:
        pkgs_str = ", ".join(sorted(missing_pkgs))
        print(f"Skipped ({len(skipped)} checks; missing optional packages: {pkgs_str}):")
        for line in skipped:
            print("  " + line)
    if long_sentences:
        long_sentences.sort(key=lambda x: -x[0])
        shown = long_sentences if args.all_style else long_sentences[:8]
        print(f"\nLong sentences (>{MAX_WORDS_PER_SENTENCE}w): {len(long_sentences)} found"
              + ("" if args.all_style or len(long_sentences) <= 8 else " (top 8 shown; pass --all-style for all)"))
        for _, line in shown:
            print("  " + line)
    if problems:
        print(f"\n{len(problems)} to look at:")
        for line in problems:
            print("  " + line)
        return 1
    if args.strict_style and long_sentences:
        return 1
    if skipped:
        print("\nAll runnable checks passed (some optional scientific checks skipped).")
    else:
        print("\nAll checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
