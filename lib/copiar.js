// lib/copiar.js
// Copia al portapapeles. Si se pasa `html`, se copia como texto enriquecido (al pegar en
// Gmail/Docs conserva el formato) y además como texto plano para apps que no lo soportan.
// Devuelve true si se pudo copiar.

export function htmlATexto(html) {
  if (typeof document === "undefined") return String(html || "");
  const div = document.createElement("div");
  div.innerHTML = String(html || "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|li|tr)>/gi, "$&\n");
  return (div.textContent || "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function copiarAlPortapapeles({ texto, html }) {
  const plano = texto != null ? String(texto) : htmlATexto(html);
  try {
    if (html && typeof window !== "undefined" && window.ClipboardItem && navigator.clipboard?.write) {
      await navigator.clipboard.write([
        new window.ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([plano], { type: "text/plain" }),
        }),
      ]);
      return true;
    }
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(plano);
      return true;
    }
  } catch (e) { /* cae al método viejo */ }
  // Fallback para navegadores sin Clipboard API (o sin permiso).
  try {
    const ta = document.createElement("textarea");
    ta.value = plano;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch (e) {
    return false;
  }
}
