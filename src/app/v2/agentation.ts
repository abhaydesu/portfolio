// the v2 pages are plain HTML, so the toolbar in the root layout never reaches
// them. local dev only: it's loaded from a CDN, as nothing here bundles it
const v = (name: string, version: string) =>
  `https://esm.sh/${name}@${version}`;

export function withAgentation(html: string) {
  if (process.env.NODE_ENV !== "development") return html;
  const react = "19.3.1";
  return html.replace(
    "</body>",
    () => `<script type="module">
if (!document.prerendering) start();
else document.addEventListener("prerenderingchange", start, { once: true });
async function start() {
  const [{ createElement }, { createRoot }, { Agentation }] = await Promise.all([
    import("${v("react", react)}"),
    import("${v("react-dom", react)}/client?deps=react@${react}"),
    import("${v("agentation", "3.1.2")}?deps=react@${react},react-dom@${react}"),
  ]);
  const host = document.body.appendChild(document.createElement("div"));
  createRoot(host).render(createElement(Agentation, { endpoint: "http://localhost:4747" }));
}
</script>
</body>`,
  );
}
