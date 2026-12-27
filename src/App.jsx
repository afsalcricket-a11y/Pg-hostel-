import { useState } from "react";
import PgSettingsModal from "./components/PgSettingsModal";
import { loadPgSettings } from "./utils/pgSettings";

// Inside your component:
const [pgSettings, setPgSettings] = useState(loadPgSettings);
const [showSettings, setShowSettings] = useState(false);

// In your top header bar:
<button
  onClick={() => setShowSettings(true)}
  className="bg-gray-100 hover:bg-gray-200 text-sm font-medium px-3 py-1.5 rounded-lg"
>
  PG Settings
</button>

// At the bottom of your JSX:
{showSettings && (
  <PgSettingsModal
    settings={pgSettings}
    onSave={setPgSettings}
    onClose={() => setShowSettings(false)}
  />
)}
