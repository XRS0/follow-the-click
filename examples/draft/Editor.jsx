import { useState } from "react";
import { writeDraft } from "./drafts.js";

export function Editor({ initialDraft }) {
  const [body, setBody] = useState(initialDraft);
  const [status, setStatus] = useState("");

  async function save() {
    setStatus("Saving");
    try {
      await writeDraft(body);
    } finally {
      setStatus("Saved");
    }
  }

  return (
    <section>
      <textarea aria-label="Draft" value={body} onChange={e => setBody(e.target.value)} />
      <button onClick={save}>Save</button>
      <output>{status}</output>
    </section>
  );
}
