import { useEffect, useRef, useState } from "react";
import { Copy, Check, TriangleAlert, X } from "lucide-react";
import CodeEditor from "./CodeEditor";
import type { CodeLang } from "./CodeEditor";
import Select from "./Select";
import * as api from "../api";
import { toast } from "../store";
import type { RequestTab } from "../store";
import type { SendInput } from "../types";
import "../codePanel.css";

const WIDTH_KEY = "restly.codePanelWidth";
const MIN_WIDTH = 280;
const DEFAULT_WIDTH = 420;
const DEBOUNCE_MS = 200;

// Backend ids from internal/snippet.Langs; anything else is shown as-is.
const LANG_LABEL: Record<string, string> = {
  curl: "cURL",
  fetch: "JavaScript fetch",
  python: "Python requests",
  go: "Go net/http",
};

function clampWidth(px: number): number {
  return Math.min(Math.max(px, MIN_WIDTH), window.innerWidth * 0.7);
}

function loadWidth(): number {
  const saved = Number(localStorage.getItem(WIDTH_KEY));
  return clampWidth(saved > 0 ? saved : DEFAULT_WIDTH);
}

interface Props {
  tab: RequestTab;
  buildInput: () => SendInput;
  onChange: () => void;
  onClose: () => void;
}

// The code panel: a resizable column docked to the right of the request editor and
// response, so both stay visible while it's open (see RequestTab's code-panel-row).
export default function SnippetPanel({ tab, buildInput, onChange, onClose }: Props) {
  const [langs, setLangs] = useState<string[]>([]);
  const [width, setWidth] = useState(loadWidth);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const copyTimer = useRef<number | undefined>(undefined);
  const lastKeyRef = useRef<string | null>(null);
  // Mirrors `width` but updated synchronously inside the drag handler below, so a pointerup
  // that fires before React re-renders from the preceding pointermove still saves the final
  // value instead of a stale one.
  const widthRef = useRef(width);
  // Bumped on every regen request; a response is applied only if it's still the latest,
  // so a stale one that resolves late (out of order) is dropped instead of overwriting
  // newer code.
  const seq = useRef(0);

  useEffect(() => {
    api.snippetLangs().then(setLangs).catch((err) => toast(String(err), "error"));
    return () => window.clearTimeout(copyTimer.current);
  }, []);

  // Debounce BEFORE serializing so unrelated root store bumps (toasts, WS events, sidebar edits)
  // and fast typing never run synchronous JSON.stringify on large request bodies.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const input = buildInput();
      const key = JSON.stringify({ item: input.item, env: input.env, lang: tab.snippetLang });
      if (key === lastKeyRef.current) return;
      lastKeyRef.current = key;
      const mySeq = ++seq.current;
      api
        .snippet(input, tab.snippetLang)
        .then((code) => {
          if (seq.current !== mySeq) return;
          setError("");
          tab.snippetCode = code;
          onChange();
        })
        .catch((err) => {
          if (seq.current === mySeq) setError(String(err).replace(/^Error: /, ""));
        });
    }, DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  });

  function startDrag(e: React.PointerEvent) {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = widthRef.current;
    function onMove(ev: PointerEvent) {
      const next = clampWidth(startWidth + (startX - ev.clientX));
      widthRef.current = next;
      setWidth(next);
    }
    function onUp() {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      localStorage.setItem(WIDTH_KEY, String(widthRef.current));
    }
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  }

  return (
    <div className="code-panel" style={{ width }}>
      <div className="code-panel-divider" onPointerDown={startDrag} />
      <div className="code-panel-toolbar">
        <b className="code-panel-title">Code</b>
        <Select
          className="code-panel-lang"
          value={tab.snippetLang}
          onChange={(v) => {
            tab.snippetLang = v;
            onChange();
          }}
          ariaLabel="Snippet language"
          options={(langs.length ? langs : [tab.snippetLang]).map((l) => ({ value: l, label: LANG_LABEL[l] ?? l }))}
        />
        <button
          className={`code-panel-copy${copied ? " code-panel-copied" : ""}`}
          onClick={() => {
            api
              .ClipboardSetText(tab.snippetCode)
              .then(() => {
                toast("Copied");
                setCopied(true);
                window.clearTimeout(copyTimer.current);
                copyTimer.current = window.setTimeout(() => setCopied(false), 1200);
              })
              .catch((err) => toast(String(err), "error"));
          }}
        >
          {copied ? <Check size={13} strokeWidth={1.75} aria-hidden="true" /> : <Copy size={13} strokeWidth={1.75} aria-hidden="true" />}
          {copied ? "Copied" : "Copy"}
        </button>
        <button className="icon code-panel-close" title="Close" aria-label="Close" onClick={onClose}>
          <X size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
      <div className="code-panel-body">
        {error ? (
          <div className="code-panel-error" role="alert">
            <TriangleAlert size={15} strokeWidth={1.75} aria-hidden="true" />
            <div>
              <b>Couldn't generate the code</b>
              <span>{error}</span>
            </div>
          </div>
        ) : (
          <CodeEditor value={tab.snippetCode} language={tab.snippetLang as CodeLang} readOnly />
        )}
      </div>
    </div>
  );
}
