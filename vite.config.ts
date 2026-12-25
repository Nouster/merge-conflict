import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
// @ts-expect-error : modules du build, en JavaScript
import { PRACTICE, parseFiche, sectionsOf } from "./scripts/lib/fiches.mjs";
// @ts-expect-error : modules du build, en JavaScript
import { inline, renderMarkdown } from "./scripts/lib/markdown.mjs";
// @ts-expect-error : modules du build, en JavaScript
import { contentPath } from "./scripts/lib/langs.mjs";
import { openLangs } from "./src/langcore.ts";
// @ts-expect-error : modules du build, en JavaScript
import { parseChangelog } from "./scripts/lib/changelog.mjs";
// @ts-expect-error : modules du build, en JavaScript
import { SPLASH_SCREENS, splashMedia } from "./scripts/lib/icon.mjs";
// @ts-expect-error : modules du build, en JavaScript
import { serviceWorker } from "./scripts/lib/sw.mjs";

/**
 * Module virtuel `virtual:fiches` : les fiches notions déjà converties en HTML au moment du build.
 * #526 Rangées par langue : langue → branche → mot, pour les langues ouvertes seulement.
 * Le navigateur ne reçoit ni Markdown ni parseur : seulement des données prêtes à afficher.
 */
function fiches(): Plugin {
  const id = "virtual:fiches";
  return {
    name: "merge-conflict-fiches",
    resolveId: (s) => (s === id ? "\0" + id : null),
    load(s) {
      if (s !== "\0" + id) return null;
      const all: Record<string, Record<string, Record<string, unknown>>> = {};
      // Fiches des seules branches ouvertes : rien d'une branche à venir n'arrive dans le navigateur.
      // Le site de test (/develop/) ouvre aussi les branches en préparation (« preview »).
      const develop = process.env.VITE_APP_ENV === "develop";
      const open = new Set((JSON.parse(readFileSync(join(__dirname, "src", "branches.json"), "utf8")) as { id: string; available: boolean; preview?: boolean }[]).filter((t) => t.available || (develop && t.preview)).map((t) => t.id));
      this.addWatchFile(join(__dirname, "src", "branches.json"));
      for (const lang of openLangs(develop)) {
        const out: Record<string, Record<string, unknown>> = (all[lang] = {});
        const base = join(__dirname, contentPath(lang), "fiches");
        for (const theme of (existsSync(base) ? readdirSync(base) : []).filter((t) => open.has(t))) {
          out[theme] = {};
          for (const file of readdirSync(join(base, theme)).filter((f) => f.endsWith(".md"))) {
            const path = join(base, theme, file);
            this.addWatchFile(path);
            const { meta, sections, order } = parseFiche(readFileSync(path, "utf8"));
            out[theme][meta.mot] = {
              mot: meta.mot,
              ...(meta.notion && meta.notion !== meta.mot ? { notion: meta.notion } : {}),
              titre: meta.titre,
              niveau: meta.niveau,
              voirAussi: meta.voir_aussi ?? [],
              docs: meta.docs ?? [],
              sections: (sectionsOf(order, lang) as string[]).map((t) => ({ titre: t, html: renderMarkdown(sections.get(t) ?? ""), ...(PRACTICE.includes(t) ? { pratique: true } : {}) })),
              // #214 Vrai ou faux : textes en HTML
              defis: ((meta.defis ?? []) as { affirmation: string; reponse: string; explication: string }[]).map((d) => ({
                affirmation: inline(d.affirmation),
                reponse: d.reponse,
                explication: inline(d.explication),
              })),
              // #214 Pas à pas (modèle graphe git), sous « En pratique »
              pasAPas: meta.pas_a_pas ?? null,
            };
          }
        }
      }
      return `export default ${JSON.stringify(all)};`;
    },
  };
}

/** Module virtuel `virtual:changelog` : les versions de CHANGELOG.md, prêtes à afficher. */
function changelog(): Plugin {
  const id = "virtual:changelog";
  return {
    name: "merge-conflict-changelog",
    resolveId: (s) => (s === id ? "\0" + id : null),
    load(s) {
      if (s !== "\0" + id) return null;
      const path = join(__dirname, "CHANGELOG.md");
      this.addWatchFile(path);
      const { releases, errors } = parseChangelog(readFileSync(path, "utf8"));
      if (errors.length) this.error(`CHANGELOG.md : ${errors.join(" ; ")}`);
      return `export default ${JSON.stringify(releases)};`;
    },
  };
}

/**
 * App installable (#116) : manifeste et balises iPhone.
 * Le site develop a son propre manifeste (nom et portée à lui) : les deux s'installent côte à côte.
 */
export function webManifest(develop: boolean) {
  return {
    id: "./",
    name: develop ? "Merge Conflict (develop)" : "Merge Conflict",
    short_name: develop ? "MC develop" : "Merge Conflict",
    description: "Des mots croisés pour développeurs : résous les conflits, trouve le merge final.",
    lang: "fr",
    start_url: "./",
    scope: "./",
    display: "standalone",
    orientation: "any",
    background_color: "#0d1117",
    theme_color: "#0d1117",
    icons: [
      { src: "icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

function installable(): Plugin {
  const develop = process.env.VITE_APP_ENV === "develop";
  const json = () => JSON.stringify(webManifest(develop), null, 2);
  type S = { width: number; height: number; ratio: number; file: string };
  return {
    name: "merge-conflict-installable",
    configureServer(server) {
      server.middlewares.use("/manifest.webmanifest", (_req, res) => {
        res.setHeader("Content-Type", "application/manifest+json");
        res.end(json());
      });
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "manifest.webmanifest", source: json() });
    },
    transformIndexHtml: () => [
      { tag: "link", attrs: { rel: "manifest", href: "./manifest.webmanifest", ...(develop ? { crossorigin: "use-credentials" } : {}) }, injectTo: "head" },
      { tag: "meta", attrs: { name: "mobile-web-app-capable", content: "yes" }, injectTo: "head" },
      { tag: "meta", attrs: { name: "apple-mobile-web-app-capable", content: "yes" }, injectTo: "head" },
      { tag: "meta", attrs: { name: "apple-mobile-web-app-status-bar-style", content: "black" }, injectTo: "head" },
      { tag: "meta", attrs: { name: "apple-mobile-web-app-title", content: develop ? "MC develop" : "Merge Conflict" }, injectTo: "head" },
      ...(SPLASH_SCREENS as S[]).map((s) => ({
        tag: "link",
        attrs: { rel: "apple-touch-startup-image", href: `./splash/${s.file}`, media: splashMedia(s) as string },
        injectTo: "head" as const,
      })),
    ],
  };
}

/**
 * Jeu hors ligne (#117) : sw.js écrit à la fin du build, avec tous les fichiers du jeu et les icônes.
 * La version change dès qu'un fichier change : le navigateur voit alors une mise à jour.
 */
function offline(): Plugin {
  const develop = process.env.VITE_APP_ENV === "develop";
  return {
    name: "merge-conflict-offline",
    apply: "build",
    writeBundle(options, bundle) {
      const files = [
        ...Object.keys(bundle).filter((f) => !f.endsWith(".map")),
        ...readdirSync(join(__dirname, "public", "icons")).map((f) => `icons/${f}`),
        // Pages statiques de public/ (confidentialite.html, #430) : hors bundle, donc à lister à part
        ...readdirSync(join(__dirname, "public")).filter((f) => f.endsWith(".html")),
      ].sort();
      const hash = createHash("sha256");
      for (const f of Object.keys(bundle).sort()) {
        const out = bundle[f];
        hash.update(f).update(out.type === "chunk" ? out.code : typeof out.source === "string" ? out.source : Buffer.from(out.source));
      }
      const version = hash.digest("hex").slice(0, 12);
      writeFileSync(join(options.dir!, "sw.js"), serviceWorker({ files, version, cacheName: develop ? "mc-develop" : "mc-prod", gated: develop }));
    },
  };
}

// Chemins relatifs : le site fonctionne à la racine (merge-conflict.dev) comme dans un sous-dossier (/develop/)
export default defineConfig({
  base: "./",
  plugins: [fiches(), changelog(), installable(), offline()],
});
