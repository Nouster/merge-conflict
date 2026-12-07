// Reads CHANGELOG.md: a "## <version> · <title>" heading, then "- feat: …" or "- fix: …" lines.
export const UPCOMING = "Upcoming";

/** @returns {{ releases: { version: string, titre: string, items: { kind: "feat" | "fix", text: string }[] }[], errors: string[] }} */
export function parseChangelog(text) {
  const releases = [];
  const errors = [];
  const seen = new Set();
  text.split(/\r?\n/).forEach((line, i) => {
    const n = i + 1;
    const head = line.match(/^##\s+(.+?)\s+·\s+(.+)$/);
    if (head) {
      const [, version, titre] = head;
      if (version !== UPCOMING && !/^v\d+\.\d+\.\d+$/.test(version)) errors.push(`ligne ${n} : version « ${version} » (attendu vX.Y.Z ou « ${UPCOMING} »)`);
      if (seen.has(version)) errors.push(`ligne ${n} : version « ${version} » en double`);
      seen.add(version);
      releases.push({ version, titre: titre.trim(), items: [] });
      return;
    }
    if (/^##\s/.test(line)) return errors.push(`ligne ${n} : titre de version attendu sous la forme « ## vX.Y.Z · Titre »`);
    if (!line.startsWith("- ")) return;
    const item = line.match(/^- (feat|fix): (.+)$/);
    if (!item) return errors.push(`ligne ${n} : une ligne commence par « - feat: » ou « - fix: »`);
    if (!releases.length) return errors.push(`ligne ${n} : ligne avant toute version`);
    releases[releases.length - 1].items.push({ kind: item[1], text: item[2].trim() });
  });
  for (const r of releases) if (!r.items.length && r.version !== UPCOMING) errors.push(`version ${r.version} : aucune ligne`);
  if (releases.findIndex((r) => r.version === UPCOMING) > 0) errors.push(`« ${UPCOMING} » doit être la première section`);
  if (/\b(19|20)\d\d-\d\d-\d\d\b/.test(text)) errors.push("pas de dates dans les patch notes");
  return { releases: releases.filter((r) => r.items.length), errors };
}

/**
 * Lines a pull request adds under "Upcoming" (#179): present in the head CHANGELOG.md, absent from the base one.
 * @returns {{ kind: "feat" | "fix", text: string }[]}
 */
export function addedUpcoming(baseText, headText) {
  const upcoming = (text) => parseChangelog(text).releases.find((r) => r.version === UPCOMING)?.items ?? [];
  const before = new Set(upcoming(baseText).map((i) => `${i.kind}: ${i.text}`));
  return upcoming(headText).filter((i) => !before.has(`${i.kind}: ${i.text}`));
}
