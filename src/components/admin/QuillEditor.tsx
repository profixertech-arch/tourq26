"use client";

import { useEffect, useRef } from "react";
import { sanitizeBlogHtml } from "@/lib/blog-sanitize";

export type QuillEditorProps = {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  /** Quill `modules` option (toolbar, clipboard, …). Captured once on mount — keep stable via `useMemo`. */
  modules: Record<string, unknown>;
  className?: string;
  /** Called once with the Quill instance, for callers that drive it directly (e.g. inserting embeds). */
  onReady?: (quill: unknown) => void;
};

type ImageBlot = {
  new (...args: never[]): { domNode: HTMLElement; format(name: string, value: string): void };
  formats(node: HTMLElement): Record<string, string>;
};

let blotsRegistered = false;

/** Quill's stock image blot keeps `alt`/`width`/`height` but drops `title` — extend it so an
 *  image's title survives both editing and re-loading saved HTML. */
function registerImageWithTitle(Quill: typeof import("quill").default) {
  const BaseImage = Quill.import("formats/image") as ImageBlot;
  class ImageWithTitle extends BaseImage {
    static formats(node: HTMLElement) {
      const formats = super.formats(node);
      const title = node.getAttribute("title");
      if (title) formats.title = title;
      return formats;
    }
    format(name: string, value: string) {
      if (name !== "title") return super.format(name, value);
      if (value) this.domNode.setAttribute("title", value);
      else this.domNode.removeAttribute("title");
    }
  }
  Quill.register(ImageWithTitle as never, true);
}

/** Quill 1.x has no tables and silently drops them. Keep each `<table>` as one opaque block that
 *  round-trips its markup; cells are edited in TableDialog. */
function registerTable(Quill: typeof import("quill").default) {
  const BlockEmbed = Quill.import("blots/block/embed") as { new (...args: never[]): object; create(value?: string): HTMLElement };
  class TableBlot extends BlockEmbed {
    static blotName = "table";
    static tagName = "TABLE";
    static create(innerHtml: string) {
      const node = super.create();
      // Re-wrapped so the sanitiser sees rows in context; unwrapped again for the blot's own node.
      node.innerHTML = sanitizeBlogHtml(`<table>${innerHtml}</table>`).replace(/^<table>|<\/table>$/g, "");
      node.setAttribute("contenteditable", "false");
      return node;
    }
    static value(node: HTMLElement) {
      return node.innerHTML;
    }
  }
  Quill.register(TableBlot as never, true);
  (Quill.import("ui/icons") as Record<string, string>).table =
    '<svg viewBox="0 0 18 18"><rect class="ql-stroke" x="2" y="3" width="14" height="12" fill="none"/><path class="ql-stroke" d="M2 7h14M2 11h14M9 7v8" fill="none"/></svg>';
}

function registerBlots(Quill: typeof import("quill").default) {
  if (blotsRegistered) return;
  blotsRegistered = true;
  registerImageWithTitle(Quill);
  registerTable(Quill);
}

/** The editor's HTML as it should be stored (without editor-only attributes). */
function editorHtml(root: HTMLElement) {
  return root.innerHTML.replace(/(<table\b[^>]*?) contenteditable="false"/g, "$1");
}

/**
 * Quill 1.x without react-quill — avoids React 19’s removed `findDOMNode` used by react-quill.
 */
export function QuillEditor({ value, onChange, placeholder, modules, className, onReady }: QuillEditorProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const quillRef = useRef<InstanceType<typeof import("quill").default> | null>(null);
  const skipEmit = useRef(false);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  const initialModulesRef = useRef(modules);
  const initialPlaceholderRef = useRef(placeholder);
  const initialValueRef = useRef(value);

  useEffect(() => {
    let cancelled = false;
    const mountEl = wrapRef.current;
    if (!mountEl) return;

    (async () => {
      const Quill = (await import("quill")).default;
      if (cancelled) return;
      registerBlots(Quill);

      const q = new Quill(mountEl, {
        theme: "snow",
        placeholder: initialPlaceholderRef.current ?? "",
        modules: initialModulesRef.current,
      } as never);
      quillRef.current = q;
      onReadyRef.current?.(q);

      const start = initialValueRef.current;
      if (start) {
        q.clipboard.dangerouslyPasteHTML(start);
      }

      q.on("text-change", () => {
        if (skipEmit.current) return;
        const html = editorHtml(q.root);
        const out = html === "<p><br></p>" || html === "<p></p>" ? "" : html;
        onChangeRef.current(out);
      });
    })();

    return () => {
      cancelled = true;
      quillRef.current = null;
      mountEl.innerHTML = "";
    };
  }, []);

  useEffect(() => {
    const q = quillRef.current;
    if (!q) return;
    const cur = editorHtml(q.root);
    const norm = (s: string) => (s === "" || s === "<p><br></p>" || s === "<p></p>" ? "" : s);
    if (norm(value) === norm(cur)) return;
    skipEmit.current = true;
    q.clipboard.dangerouslyPasteHTML(value || "<p><br></p>");
    skipEmit.current = false;
  }, [value]);

  return <div ref={wrapRef} className={className} />;
}
