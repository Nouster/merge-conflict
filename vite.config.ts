import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
// @ts-expect-error : modules du build, en JavaScript
import { parseFiche, sectionsOf } from "./scripts/lib/fiches.mjs";
// @ts-expect-error : modules du build, en JavaScript
import { renderMarkdown } from "./scripts/lib/markdown.mjs";

/**
 * Module virtuel `virtual:fiches` : les fiches notions déjà converties en HTML au moment du build.
 * Le navigateur ne reçoit ni Markdown ni parseur : seulement des données prêtes à afficher.
 */
function fiches(): Plugin {
  const id = "virtual:fiches";
  const base = join(__dirname, "content", "fiches");
  return {
    name: "merge-conflict-fiches",
    resolveId: (s) => (s === id ? "\0" + id : null),
    load(s) {
      if (s !== "\0" + id) return null;
      const out: Record<string, Record<string, unknown>> = {};
      // Fiches des seules branches ouvertes : rien d'une branche à venir n'arrive dans le navigateur
      const open = new Set((JSON.parse(readFileSync(join(__dirname, "src", "branches.json"), "utf8")) as { id: string; available: boolean }[]).filter((t) => t.available).map((t) => t.id));
      this.addWatchFile(join(__dirname, "src", "branches.json"));
      for (const theme of readdirSync(base).filter((t) => open.has(t))) {
        out[theme] = {};
        for (const file of readdirSync(join(base, theme)).filter((f) => f.endsWith(".md"))) {
          const path = join(base, theme, file);
          this.addWatchFile(path);
          const { meta, sections, order } = parseFiche(readFileSync(path, "utf8"));
          out[theme][meta.mot] = {
            mot: meta.mot,
            titre: meta.titre,
            niveau: meta.niveau,
            voirAussi: meta.voir_aussi ?? [],
            docs: meta.docs ?? [],
            sections: (sectionsOf(order) as string[]).map((t) => ({ titre: t, html: renderMarkdown(sections.get(t) ?? "") })),
          };
        }
      }
      return `export default ${JSON.stringify(out)};`;
    },
  };
}

// Chemins relatifs : le site fonctionne sous https://<compte>.github.io/merge-conflict/
export default defineConfig({
  base: "./",
  plugins: [fiches()],
});
