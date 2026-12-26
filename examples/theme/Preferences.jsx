import { useState } from "react";

const key = "editor.theme";

// This preference is intentionally scoped to this browser.
export function Preferences() {
  const [theme, setTheme] = useState(() => localStorage.getItem(key) ?? "light");
  const [status, setStatus] = useState("");

  function save() {
    try {
      localStorage.setItem(key, theme);
      setStatus("Saved on this device");
    } catch {
      setStatus("Storage unavailable");
    }
  }

  return (
    <section>
      <select aria-label="Theme" value={theme} onChange={e => {
        setTheme(e.target.value);
        setStatus("");
      }}>
        <option>light</option>
        <option>dark</option>
      </select>
      <button onClick={save}>Save</button>
      <output>{status}</output>
    </section>
  );
}
