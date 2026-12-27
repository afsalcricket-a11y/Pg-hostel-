import { useState } from "react";
import { savePgSettings } from "../utils/pgSettings";

export default function PgSettingsModal({ settings, onSave, onClose }) {
  const [form, setForm] = useState(settings);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    savePgSettings(form);
    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl w-full max-w-md p-5 space-y-3 shadow-lg"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">PG Settings</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 text-xl leading-none px-2"
          >
            &times;
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">PG Name</label>
          <input
            name="pgName"
            value={form.pgName}
            onChange={handleChange}
            placeholder="e.g., Sri Lakshmi PG"
            className="w-full border rounded-lg px-3 py-2 text-sm"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Address</label>
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Area / Street, City"
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1">Owner Phone</label>
            <input
              name="ownerPhone"
              value={form.ownerPhone}
              onChange={handleChange}
              placeholder="9876543210"
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Due Date</label>
            <input
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
              placeholder="5th"
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">UPI ID (for WhatsApp)</label>
          <input
            name="upiId"
            value={form.upiId}
            onChange={handleChange}
            placeholder="owner@oksbi"
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 border py-2 rounded-lg text-sm font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium"
          >
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}
