import { useState } from "react";
import { Card } from "@/components/ui-kit";
import { api } from "@/lib/backend/http";
import type { PlatformSettings } from "@/lib/backend/platform-settings";
import { buttonClass, errorText, useT } from "./shared";

export function RestaurantMode({
  settings,
  onChange,
}: {
  settings: PlatformSettings;
  onChange: (settings: PlatformSettings) => void;
}) {
  const t = useT();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function toggle() {
    setSaving(true);
    setError("");
    try {
      onChange(
        await api<PlatformSettings>("/platform/settings", {
          method: "PATCH",
          body: { multiRestaurantEnabled: !settings.multiRestaurantEnabled },
        }),
      );
    } catch (e) {
      setError(errorText(e, "Could not change restaurant mode."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-semibold">{t("Multi-restaurant mode", "የብዙ ምግብ ቤቶች ሁነታ")}</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {settings.multiRestaurantEnabled
              ? t(
                  "Enabled. Disabling limits access to the main restaurant and signs out other restaurants. Their data is kept.",
                  "ነቅቷል። ማጥፋት መዳረሻን ለዋናው ምግብ ቤት ብቻ ይገድባል። መረጃው ይቀመጣል።",
                )
              : t(
                  "Disabled. Only the main restaurant is available. Enable to add restaurants and let staff choose a restaurant at sign-in.",
                  "ጠፍቷል። ዋናው ምግብ ቤት ብቻ ይገኛል። ተጨማሪ ምግብ ቤቶችን ለመጨመር ያንቁ።",
                )}
          </p>
        </div>
        <button
          type="button"
          className={buttonClass}
          disabled={saving}
          onClick={() => void toggle()}
        >
          {saving
            ? t("Saving…", "በማስቀመጥ ላይ…")
            : settings.multiRestaurantEnabled
              ? t("Disable multi-restaurant", "የብዙ ምግብ ቤቶች ሁነታን አጥፋ")
              : t("Enable multi-restaurant", "የብዙ ምግብ ቤቶች ሁነታን አንቃ")}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </Card>
  );
}
