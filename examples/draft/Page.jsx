import { Editor } from "./Editor.jsx";

export function Page() {
  return <Editor initialDraft={localStorage.getItem("draft.v1") ?? ""} />;
}
