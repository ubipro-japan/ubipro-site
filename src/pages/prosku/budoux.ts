import { useEffect, type RefObject } from "react";

/**
 * Japanese phrase-level line breaking for browsers without
 * `word-break: auto-phrase` (Safari, Firefox).
 *
 * BudouX splits each Japanese text node into phrases, and a zero-width
 * space is inserted between them. Combined with `word-break: keep-all`
 * in CSS (.lp-ja), lines can only break at those phrase boundaries.
 *
 * Only the text of existing text nodes is changed (no elements are
 * added), so React's reconciliation is not affected. A MutationObserver
 * also processes text that React renders later (wizard steps, modals,
 * language switch).
 */

const ZWSP = "\u200B";
const JA = /[\u3040-\u30FF\u3400-\u9FFF]/;
const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "CODE", "PRE"]);

type Parser = { parse: (text: string) => string[] };
let parserPromise: Promise<Parser> | null = null;

function loadParser(): Promise<Parser> {
  if (!parserPromise) {
    parserPromise = import("./budoux-ja").then((m) => m.createJapaneseParser());
  }
  return parserPromise;
}

// Last value written to each text node, so our own writes are not processed again.
const done = new WeakMap<Text, string>();

function processText(node: Text, parser: Parser) {
  const current = node.nodeValue ?? "";
  if (done.get(node) === current || !JA.test(current)) return;
  const parent = node.parentElement;
  if (!parent || SKIP.has(parent.tagName) || parent.closest(".whitespace-nowrap")) return;
  // A zero-width space written in the copy (content.ts) is kept as a manual break hint.
  const next = current
    .split(ZWSP)
    .map((part) => parser.parse(part).join(ZWSP))
    .join(ZWSP);
  done.set(node, next);
  if (next !== current) node.nodeValue = next;
}

function processTree(root: Node, parser: Parser) {
  if (root.nodeType === Node.TEXT_NODE) {
    processText(root as Text, parser);
    return;
  }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n = walker.nextNode();
  while (n) {
    processText(n as Text, parser);
    n = walker.nextNode();
  }
}

export function useBudoux(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const root = ref.current;
    if (!enabled || !root) return;
    let observer: MutationObserver | null = null;
    let cancelled = false;

    loadParser().then((parser) => {
      if (cancelled) return;
      processTree(root, parser);
      observer = new MutationObserver((records) => {
        for (const r of records) {
          if (r.type === "characterData") processTree(r.target, parser);
          else r.addedNodes.forEach((n) => processTree(n, parser));
        }
      });
      observer.observe(root, { subtree: true, childList: true, characterData: true });
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [ref, enabled]);
}
