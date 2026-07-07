import { useState } from "react";
import { Card, Field, inputClass } from "../components/UI";

export default function Settings() {
  const [lang, setLang] = useState("English");
  const [saved, setSaved] = useState(false);

  return (
    <div className="max-w-2xl space-y-5">
      <Card title="Company information">
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="Company name">
            <input className={inputClass} defaultValue="Your Company Ltd" />
          </Field>
          <Field label="Timezone">
            <input className={inputClass} defaultValue="East Africa Time (EAT, UTC+3)" disabled />
          </Field>
          <Field label="Working hours start">
            <input type="time" className={inputClass} defaultValue="08:00" />
          </Field>
          <Field label="Working hours end">
            <input type="time" className={inputClass} defaultValue="17:00" />
          </Field>
        </div>
      </Card>

      <Card title="Language & region">
        <Field label="Interface language">
          <div className="flex gap-2">
            {["English", "Kiswahili"].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
                  lang === l
                    ? "bg-navy-500 text-white border-navy-500"
                    : "bg-white text-navy-400 border-navy-100 hover:border-navy-300"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </Field>
      </Card>

      <Card title="Notifications">
        {["Email", "SMS", "WhatsApp", "Push notifications"].map((channel) => (
          <label key={channel} className="flex items-center justify-between py-2.5 border-b border-navy-50 last:border-0">
            <span className="text-sm text-navy-500">{channel}</span>
            <input type="checkbox" defaultChecked className="rounded border-navy-200 w-4 h-4" />
          </label>
        ))}
      </Card>

      <button
        onClick={() => {
          setSaved(true);
          setTimeout(() => setSaved(false), 2000);
        }}
        className="px-5 py-2.5 rounded-lg bg-gold-400 text-navy-700 text-sm font-medium hover:bg-gold-300"
      >
        {saved ? "Saved ✓" : "Save changes"}
      </button>
    </div>
  );
}
