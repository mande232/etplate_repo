import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import * as Icons from "lucide-react";
import { useT } from "@/lib/i18n";

/**
 * AdminLTE-style card: header tools to collapse, pop out into a floating window
 * (draggable by its header, resizable from the corner, no backdrop so the page
 * stays usable) and maximize. Mode, position and size are remembered per id.
 */
export type DockableCardMode = "docked" | "floating" | "maximized";

type Rect = { x: number; y: number; w: number; h: number };

type Stored = { mode: DockableCardMode; collapsed: boolean; rect: Rect | null };

const MIN_W = 320;
const MIN_H = 220;

function storageKey(id: string) {
  return `ethioplate.dockable-card.${id}`;
}

function readStored(id: string): Stored {
  const fallback: Stored = { mode: "docked", collapsed: false, rect: null };
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(storageKey(id));
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<Stored>;
    const mode = parsed.mode === "floating" || parsed.mode === "maximized" ? parsed.mode : "docked";
    return { mode, collapsed: Boolean(parsed.collapsed), rect: parsed.rect ?? null };
  } catch {
    return fallback;
  }
}

function writeStored(id: string, value: Stored) {
  try {
    window.localStorage.setItem(storageKey(id), JSON.stringify(value));
  } catch {
    // ignore quota / private mode
  }
}

/** Keep the window on screen, with at least the header reachable. */
function clampRect(rect: Rect): Rect {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = Math.min(Math.max(rect.w, MIN_W), vw - 16);
  const h = Math.min(Math.max(rect.h, MIN_H), vh - 16);
  const x = Math.min(Math.max(rect.x, 8), vw - w - 8);
  const y = Math.min(Math.max(rect.y, 8), vh - 48);
  return { x, y, w, h };
}

function defaultRect(): Rect {
  const w = Math.min(560, window.innerWidth - 32);
  const h = Math.min(Math.round(window.innerHeight * 0.75), 720);
  return clampRect({ x: window.innerWidth - w - 24, y: 80, w, h });
}

export function DockableCard({
  id,
  title,
  badge,
  actions,
  className = "",
  children,
}: {
  /** Unique, stable id: the card's layout is remembered under it. */
  id: string;
  title: ReactNode;
  badge?: ReactNode;
  /** Extra header buttons, shown before the window tools. */
  actions?: ReactNode;
  className?: string;
  /** Receives the mode so content can grow to fill a floating/maximized window. */
  children: (mode: DockableCardMode) => ReactNode;
}) {
  const t = useT();
  // Start docked (matches the server render); restore the saved layout after mount.
  const [state, setState] = useState<Stored>({ mode: "docked", collapsed: false, rect: null });
  useEffect(() => {
    setState(readStored(id));
  }, [id]);
  const panelRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ dx: number; dy: number } | null>(null);

  const update = useCallback(
    (patch: Partial<Stored> | ((prev: Stored) => Partial<Stored>)) => {
      setState((prev) => {
        const next = { ...prev, ...(typeof patch === "function" ? patch(prev) : patch) };
        writeStored(id, next);
        return next;
      });
    },
    [id],
  );

  const { mode, collapsed } = state;
  const rect = mode === "floating" ? clampRect(state.rect ?? defaultRect()) : null;

  // Re-clamp when the viewport shrinks so the window never ends up off screen.
  useEffect(() => {
    if (mode !== "floating") return;
    const onResize = () => update((prev) => ({ rect: clampRect(prev.rect ?? defaultRect()) }));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [mode, update]);

  // Esc leaves maximized view.
  useEffect(() => {
    if (mode !== "maximized") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") update({ mode: "docked" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, update]);

  // Persist the size after the user drags the native resize corner.
  useEffect(() => {
    const el = panelRef.current;
    if (mode !== "floating" || collapsed || !el || typeof ResizeObserver === "undefined") return;
    let timer: number | undefined;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const box = el.getBoundingClientRect();
        update((prev) => {
          const base = prev.rect ?? defaultRect();
          if (Math.abs(base.w - box.width) < 2 && Math.abs(base.h - box.height) < 2) return {};
          return { rect: clampRect({ ...base, w: box.width, h: box.height }) };
        });
      }, 150);
    });
    observer.observe(el);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [mode, collapsed, update]);

  function onHeaderPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (mode !== "floating" || !rect) return;
    if ((event.target as HTMLElement).closest("button, a, input, select, textarea")) return;
    dragRef.current = { dx: event.clientX - rect.x, dy: event.clientY - rect.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onHeaderPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    const el = panelRef.current;
    if (!drag || !el || !rect) return;
    // Move the element directly while dragging; commit once on release.
    const next = clampRect({ ...rect, x: event.clientX - drag.dx, y: event.clientY - drag.dy });
    el.style.left = `${next.x}px`;
    el.style.top = `${next.y}px`;
  }

  function onHeaderPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || !rect) return;
    dragRef.current = null;
    event.currentTarget.releasePointerCapture(event.pointerId);
    update({
      rect: clampRect({ ...rect, x: event.clientX - drag.dx, y: event.clientY - drag.dy }),
    });
  }

  const toolBtn =
    "grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-surface-2 hover:text-foreground";

  const header = (
    <div
      className={`flex items-center justify-between gap-2 ${
        mode === "floating" ? "cursor-move touch-none select-none" : ""
      } ${collapsed ? "" : "mb-3"}`}
      onPointerDown={onHeaderPointerDown}
      onPointerMove={onHeaderPointerMove}
      onPointerUp={onHeaderPointerUp}
      onPointerCancel={onHeaderPointerUp}
      onDoubleClick={(event) => {
        if ((event.target as HTMLElement).closest("button, a, input, select, textarea")) return;
        if (mode !== "docked") update({ mode: mode === "maximized" ? "floating" : "maximized" });
      }}
    >
      <div className="flex min-w-0 items-center gap-2">
        {mode === "floating" ? (
          <Icons.GripVertical className="size-4 shrink-0 text-muted-foreground" />
        ) : null}
        <h3 className="truncate font-display font-semibold">{title}</h3>
        {badge}
      </div>
      <div className="flex shrink-0 items-center gap-0.5">
        {actions}
        <button
          type="button"
          className={toolBtn}
          onClick={() => update({ collapsed: !collapsed })}
          title={collapsed ? t("Expand", "ዘርጋ") : t("Collapse", "ሰብስብ")}
          aria-label={collapsed ? t("Expand", "ዘርጋ") : t("Collapse", "ሰብስብ")}
        >
          {collapsed ? <Icons.Plus className="size-4" /> : <Icons.Minus className="size-4" />}
        </button>
        {mode === "docked" ? (
          <button
            type="button"
            className={toolBtn}
            onClick={() => update({ mode: "floating", collapsed: false })}
            title={t("Pop out (movable window)", "ተንቀሳቃሽ መስኮት")}
            aria-label={t("Pop out (movable window)", "ተንቀሳቃሽ መስኮት")}
          >
            <Icons.PictureInPicture2 className="size-4" />
          </button>
        ) : null}
        <button
          type="button"
          className={toolBtn}
          onClick={() =>
            update({ mode: mode === "maximized" ? "floating" : "maximized", collapsed: false })
          }
          title={mode === "maximized" ? t("Restore", "መልስ") : t("Full screen", "ሙሉ ማያ")}
          aria-label={mode === "maximized" ? t("Restore", "መልስ") : t("Full screen", "ሙሉ ማያ")}
        >
          {mode === "maximized" ? (
            <Icons.Minimize2 className="size-4" />
          ) : (
            <Icons.Maximize2 className="size-4" />
          )}
        </button>
        {mode !== "docked" ? (
          <button
            type="button"
            className={toolBtn}
            onClick={() => update({ mode: "docked" })}
            title={t("Dock back", "ወደ ቦታው መልስ")}
            aria-label={t("Dock back", "ወደ ቦታው መልስ")}
          >
            <Icons.PanelTopClose className="size-4" />
          </button>
        ) : null}
      </div>
    </div>
  );

  const body = collapsed ? null : (
    <div className={mode === "docked" ? "" : "flex min-h-0 flex-1 flex-col"}>{children(mode)}</div>
  );

  if (mode === "docked") {
    return (
      <div className={`surface-card p-3 sm:p-4 ${className}`}>
        {header}
        {body}
      </div>
    );
  }

  const floatingStyle =
    mode === "floating" && rect
      ? {
          left: rect.x,
          top: rect.y,
          width: rect.w,
          height: collapsed ? undefined : rect.h,
          minWidth: MIN_W,
          minHeight: collapsed ? undefined : MIN_H,
          maxWidth: "calc(100vw - 16px)",
          maxHeight: "calc(100dvh - 16px)",
        }
      : undefined;

  return (
    <>
      {/* Placeholder where the card normally sits. */}
      <div className={`surface-card flex items-center justify-between gap-2 p-3 ${className}`}>
        <div className="flex min-w-0 items-center gap-2 text-sm">
          <Icons.PictureInPicture2 className="size-4 shrink-0 text-muted-foreground" />
          <span className="truncate font-semibold">{title}</span>
          {badge}
        </div>
        <button
          type="button"
          onClick={() => update({ mode: "docked" })}
          className="inline-flex h-8 items-center gap-1 rounded-md border border-border px-2 text-[11px] font-semibold hover:bg-surface-2"
        >
          <Icons.PanelTopClose className="size-3.5" />
          {t("Dock back", "ወደ ቦታው መልስ")}
        </button>
      </div>

      {/* Portaled to <body>: inside the page, a sticky/transformed ancestor makes
          its own stacking context and the app header (z-20) would cover the
          window. z-40 still keeps payment / receipt dialogs (z-50) above it. */}
      {createPortal(
        <div
          ref={panelRef}
          role="region"
          aria-label={typeof title === "string" ? title : undefined}
          className={`surface-card fixed z-40 flex flex-col p-3 shadow-2xl ring-1 ring-border ${
            mode === "maximized" ? "inset-2 sm:inset-4" : collapsed ? "" : "resize overflow-hidden"
          }`}
          style={floatingStyle}
        >
          {header}
          {body}
        </div>,
        document.body,
      )}
    </>
  );
}
