const englishMonths = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "2026-10-24" as the page writes dates: 24/10/2026 (vi) or Oct 24, 2026 (en). */
export const releaseDay = (iso, lang = "vi") => {
  const [year, month, day] = iso.split("-");
  if (lang === "en") return `${englishMonths[Number(month) - 1]} ${Number(day)}, ${year}`;
  return `${Number(day)}/${Number(month)}/${year}`;
};

/**
 * Names the newest release from the site's own /latest.json (worker.js), so a page built before
 * a release still shows it. The download links need no update: /download/<platform> already
 * redirects to the newest file. Without the endpoint (or offline) the built-in text stays.
 */
export async function showLatest(root) {
  try {
    const response = await fetch("/latest.json");
    if (!response.ok) return;
    const { version, date } = await response.json();
    if (!/^\d+\.\d+\.\d+$/.test(version)) return;
    const changed = root.querySelector("[data-om-version]")?.textContent !== version;
    root.querySelectorAll("[data-om-version]").forEach((element) => {
      element.textContent = version;
    });
    const lang =
      root.closest?.("[lang]")?.lang || root.lang || document.documentElement.lang || "vi";
    root.querySelectorAll("[data-om-release-date]").forEach((element) => {
      if (date) element.textContent = releaseDay(date, lang);
      else if (changed) element.closest("[data-om-release]")?.remove();
    });
  } catch {
    // Keep what the build wrote.
  }
}
