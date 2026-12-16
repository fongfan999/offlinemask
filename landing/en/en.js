import "../product.css";

// Same deferred boot as main.js: the hero intro is CSS, so the animation script waits for load
// and first paint before running.
let dispose = () => {};
const start = () =>
  import("../product.js").then(({ initOfflineMask }) => {
    dispose = initOfflineMask(document.querySelector("[data-om-page]"));
  });
const loaded = new Promise((resolve) =>
  document.readyState === "complete"
    ? resolve()
    : addEventListener("load", resolve, { once: true }),
);
const painted = new Promise((resolve) => {
  if (!PerformanceObserver.supportedEntryTypes?.includes("paint")) return resolve();
  const observer = new PerformanceObserver((list) => {
    if (!list.getEntriesByName("first-contentful-paint").length) return;
    observer.disconnect();
    resolve();
  });
  observer.observe({ type: "paint", buffered: true });
  loaded.then(() => setTimeout(resolve, 3000));
});
Promise.all([loaded, painted]).then(() => requestAnimationFrame(() => setTimeout(start)));
if (import.meta.hot) import.meta.hot.dispose(() => dispose());
