import { useEffect, useState } from "react";

/**
 * The "Integrate with POS" button and the "Disconnect POS items from stock"
 * toggle are hidden by default. They show only on a device where someone has
 * pressed Ctrl+Shift+Alt+K (press again to hide). The choice is remembered on
 * that device only. Role checks still apply on top of this.
 */
const STORAGE_KEY = "ethioplate:show-stock-pos-controls";
const EVENT = "ethioplate:stock-pos-controls";

function readFlag() {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function useHiddenStockControls() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(readFlag());
    const sync = () => setVisible(readFlag());
    function onKeyDown(event: KeyboardEvent) {
      if (!(event.ctrlKey && event.shiftKey && event.altKey)) return;
      if (event.code !== "KeyK") return;
      event.preventDefault();
      const next = !readFlag();
      try {
        if (next) window.localStorage.setItem(STORAGE_KEY, "1");
        else window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // storage blocked: keep it for this page only
      }
      window.dispatchEvent(new Event(EVENT));
      setVisible(next);
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return visible;
}
