import { useEffect } from "react";
import { EMPTY_MODULE_RECORDS, useModuleRecords } from "./module-records.ts";
import {
  SYSTEM_SETTINGS_MODULE_KEY,
  SYSTEM_SETTINGS_SAVED_EVENT,
  applyRemoteSystemSettings,
  type SystemSettingsState,
} from "./system-settings.ts";

type SystemSettingsRecord = Partial<SystemSettingsState> & { id: string };

const RECORD_ID = "settings";

/**
 * Keeps system settings (calendar, POS stock rule, receipt/tax, …) the same on
 * every device: local saves go to the API, saves from other devices replace the
 * local copy that `loadSystemSettings()` reads. Mount once, in the signed-in app.
 */
export function useSystemSettingsSync() {
  const { records, setRecords } = useModuleRecords<SystemSettingsRecord>(
    SYSTEM_SETTINGS_MODULE_KEY,
    EMPTY_MODULE_RECORDS as SystemSettingsRecord[],
  );

  useEffect(() => {
    const remote = records.find((row) => row.id === RECORD_ID);
    if (!remote) return;
    const { id: _id, ...state } = remote;
    applyRemoteSystemSettings(state);
  }, [records]);

  useEffect(() => {
    function onSaved(event: Event) {
      const state = (event as CustomEvent<SystemSettingsState>).detail;
      setRecords([{ ...state, id: RECORD_ID }]);
    }
    window.addEventListener(SYSTEM_SETTINGS_SAVED_EVENT, onSaved);
    return () => window.removeEventListener(SYSTEM_SETTINGS_SAVED_EVENT, onSaved);
  }, [setRecords]);
}
