"use client";

import { useRef, useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";

type Cell = { tag: "th" | "td"; html: string; colSpan: number; rowSpan: number };
type Grid = { caption: string; rows: Cell[][] };

const cell = (tag: Cell["tag"] = "td"): Cell => ({ tag, html: "", colSpan: 1, rowSpan: 1 });

/** A new 3×3 comparison table: header row plus two body rows. */
function emptyGrid(): Grid {
  return { caption: "", rows: [0, 1, 2].map((r) => [0, 1, 2].map(() => cell(r === 0 ? "th" : "td"))) };
}

/** Reads the inner HTML of a saved `<table>` back into an editable grid. */
function parseTable(innerHtml: string): Grid {
  const table = new DOMParser().parseFromString(`<table>${innerHtml}</table>`, "text/html").querySelector("table");
  const rows = Array.from(table?.rows ?? [], (tr) =>
    Array.from(tr.cells, (c) => ({
      tag: c.tagName === "TH" ? ("th" as const) : ("td" as const),
      html: c.innerHTML.trim(),
      colSpan: c.colSpan,
      rowSpan: c.rowSpan,
    })),
  );
  return rows.length ? { caption: table?.caption?.innerHTML ?? "", rows } : emptyGrid();
}

/** Inner HTML for the `<table>`: a leading all-`th` row becomes `<thead>`. */
function serialiseTable({ caption, rows }: Grid): string {
  const tr = (cells: Cell[]) =>
    `<tr>${cells
      .map((c) => {
        const span = `${c.colSpan > 1 ? ` colspan="${c.colSpan}"` : ""}${c.rowSpan > 1 ? ` rowspan="${c.rowSpan}"` : ""}`;
        return `<${c.tag}${span}>${c.html}</${c.tag}>`;
      })
      .join("")}</tr>`;
  const hasHead = rows[0]?.every((c) => c.tag === "th");
  const head = hasHead ? `<thead>${tr(rows[0])}</thead>` : "";
  const body = rows.slice(hasHead ? 1 : 0).map(tr).join("");
  return `${caption ? `<caption>${caption}</caption>` : ""}${head}<tbody>${body}</tbody>`;
}

export function TableDialog({
  html,
  onSave,
  onRemove,
  onClose,
}: {
  /** Inner HTML of the table being edited; empty for a new one. */
  html: string;
  onSave: (innerHtml: string) => void;
  onRemove?: () => void;
  onClose: () => void;
}) {
  // Cells are uncontrolled contentEditables (controlling them would reset the caret), so typing
  // writes into `grid` directly and `version` re-mounts the grid after rows/columns change.
  const grid = useRef<Grid | null>(null);
  grid.current ??= html ? parseTable(html) : emptyGrid();
  const [version, setVersion] = useState(0);
  const [focus, setFocus] = useState({ row: 0, col: 0 });
  const { rows } = grid.current;

  const reshape = (next: Cell[][]) => {
    grid.current = { ...grid.current!, rows: next };
    setVersion((v) => v + 1);
    setFocus((f) => ({ row: Math.min(f.row, next.length - 1), col: Math.min(f.col, next[0].length - 1) }));
  };
  const columns = Math.max(...rows.map((r) => r.length));
  const hasHeader = rows[0].every((c) => c.tag === "th");

  const addRow = () =>
    reshape([...rows.slice(0, focus.row + 1), Array.from({ length: columns }, () => cell()), ...rows.slice(focus.row + 1)]);
  const addColumn = () =>
    reshape(rows.map((r) => [...r.slice(0, focus.col + 1), cell(r[0]?.tag), ...r.slice(focus.col + 1)]));

  const tools: { label: string; run: () => void; disabled?: boolean }[] = [
    { label: "+ Row below", run: addRow },
    { label: "+ Column right", run: addColumn },
    { label: "Delete row", run: () => reshape(rows.filter((_, i) => i !== focus.row)), disabled: rows.length < 2 },
    { label: "Delete column", run: () => reshape(rows.map((r) => r.filter((_, i) => i !== focus.col))), disabled: columns < 2 },
  ];

  return (
    <Dialog open onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" aria-hidden />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="flex max-h-[90vh] w-full max-w-4xl flex-col rounded-2xl border border-border bg-surface p-6 text-foreground shadow-2xl">
          <DialogTitle className="font-display text-lg font-semibold">{html ? "Edit table" : "Insert table"}</DialogTitle>
          <p className="mt-1 text-sm text-muted-foreground">
            Click a cell and type. New rows and columns are added next to the selected cell.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {tools.map((t) => (
              <button key={t.label} type="button" onClick={t.run} disabled={t.disabled} className="btn-base btn-outline">
                {t.label}
              </button>
            ))}
            <label className="ml-auto flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={hasHeader}
                onChange={(e) =>
                  reshape(rows.map((r, i) => (i === 0 ? r.map((c) => ({ ...c, tag: e.target.checked ? "th" : "td" })) : r)))
                }
              />
              First row is a header
            </label>
          </div>
          <div className="mt-4 min-h-0 flex-1 overflow-auto">
            <table key={version} className="w-full border-collapse text-sm">
              <tbody>
                {rows.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((c, ci) => (
                      <td
                        key={ci}
                        colSpan={c.colSpan}
                        rowSpan={c.rowSpan}
                        contentEditable
                        suppressContentEditableWarning
                        aria-label={`Row ${ri + 1}, column ${ci + 1}`}
                        onFocus={() => setFocus({ row: ri, col: ci })}
                        onInput={(e) => (c.html = e.currentTarget.innerHTML)}
                        ref={(el) => {
                          if (el && el.innerHTML !== c.html) el.innerHTML = c.html;
                        }}
                        className={`min-w-32 border border-border p-2 align-top outline-none focus:ring-2 focus:ring-inset focus:ring-foreground/40 ${c.tag === "th" ? "bg-background font-semibold" : ""}`}
                      />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            {onRemove ? (
              <button type="button" onClick={onRemove} className="btn-base btn-outline mr-auto">
                Remove table
              </button>
            ) : null}
            <button type="button" onClick={onClose} className="btn-base btn-outline">
              Cancel
            </button>
            <button type="button" onClick={() => onSave(serialiseTable(grid.current!))} className="btn-base btn-primary">
              {html ? "Update table" : "Insert table"}
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
