export async function writeDraft(body) {
  const response = await fetch("/api/draft", { method: "PUT", body });
  if (!response.ok) throw new Error("Draft rejected");
}
