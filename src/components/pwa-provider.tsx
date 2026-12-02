import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Download } from "lucide-react";
import { useLang } from "@/lib/lang-context";
import { toast } from "@/lib/toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const InstallContext = createContext({ available: false, busy: false, install: () => {} });

export function PwaProvider({ children }: { children: ReactNode }) {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [installed, setInstalled] = useState(false);
  const [ios, setIos] = useState(false);
  const [busy, setBusy] = useState(false);
  const [instructions, setInstructions] = useState(false);
  const lang = useLang();
  const t = (en: string, am: string) => lang === "am" ? am : en;

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)");
    const updateDisplayMode = () => setInstalled(standalone.matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true);
    updateDisplayMode();
    setIos(/iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
    };
    const onInstalled = () => {
      setInstalled(true);
      setPrompt(null);
      setInstructions(false);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    standalone.addEventListener("change", updateDisplayMode);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      standalone.removeEventListener("change", updateDisplayMode);
    };
  }, []);

  useEffect(() => {
    // Dev is opt-in so a service worker does not interfere with ordinary local debugging.
    if (import.meta.env.DEV && import.meta.env.VITE_PWA_DEV !== "true") return;
    if (!window.isSecureContext || !("serviceWorker" in navigator)) return;
    const register = () => {
      void navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" })
        .catch((error) => console.warn("Could not register offline support", error));
    };
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
    return () => window.removeEventListener("load", register);
  }, []);

  async function install() {
    if (busy) return;
    if (!prompt) {
      if (ios) setInstructions(true);
      return;
    }
    setBusy(true);
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === "accepted") setInstalled(true);
    } catch {
      toast.error(t("Could not open installation. Use your browser’s install menu.", "መጫን አልተቻለም። የአሳሽዎን የመጫኛ ምናሌ ይጠቀሙ።"));
    } finally {
      setPrompt(null);
      setBusy(false);
    }
  }

  return (
    <InstallContext.Provider value={{ available: !installed && (Boolean(prompt) || ios), busy, install: () => void install() }}>
      {children}
      <Dialog open={instructions} onOpenChange={setInstructions}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("Install EthioPlate", "ኢትዮፕሌትን ይጫኑ")}</DialogTitle>
            <DialogDescription>
              {t("Open this page in Safari, tap Share, then Add to Home Screen. If shown, keep Open as Web App enabled, then tap Add.", "ይህን ገጽ በSafari ይክፈቱ፣ Share ከዚያ Add to Home Screen ይምረጡ። Open as Web App ካለ እንደነቃ ያቆዩት፣ ከዚያ Add ይጫኑ።")}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </InstallContext.Provider>
  );
}

export function PwaInstallButton({ compact = false }: { compact?: boolean }) {
  const { available, busy, install } = useContext(InstallContext);
  const lang = useLang();
  const label = lang === "am" ? "መተግበሪያውን ጫን" : "Install app";
  if (!available) return null;
  return <button type="button" onClick={install} disabled={busy} aria-label={label} title={label}
    className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-card px-2.5 text-sm hover:bg-surface-2 disabled:opacity-50">
    <Download className="size-4" aria-hidden="true" />
    {!compact && <span>{label}</span>}
  </button>;
}
