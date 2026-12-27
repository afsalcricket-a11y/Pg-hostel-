const STORAGE_KEY = "pg_hostel_settings";

export const DEFAULT_PG_SETTINGS = {
  pgName: "My PG Hostel",
  address: "",
  ownerPhone: "",
  upiId: "",
  dueDate: "5th",
};

export function loadPgSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved
      ? { ...DEFAULT_PG_SETTINGS, ...JSON.parse(saved) }
      : DEFAULT_PG_SETTINGS;
  } catch {
    return DEFAULT_PG_SETTINGS;
  }
}

export function savePgSettings(settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}
