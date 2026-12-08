import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

// #184 Mots présents dans plusieurs branches : seulement ceux décidés, avec des notions ou des niveaux différents
const root = new URL("../../content/", import.meta.url);
const grids = readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name !== "fiches")
  .flatMap((d) => readdirSync(new URL(`${d.name}/`, root)).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(new URL(`${d.name}/${f}`, root), "utf8"))));

test("#184 un mot n'est partagé entre branches que s'il a été décidé", () => {
  const where = new Map();
  for (const g of grids) for (const w of g.words) where.set(w.answer, [...(where.get(w.answer) ?? []), `${g.theme}-${g.level}`]);
  const shared = Object.fromEntries([...where].filter(([, l]) => l.length > 1).map(([a, l]) => [a, l.sort()]));
  assert.deepEqual(shared, {
    // #186 Autre angle : cache de CI en DevOps, cache HTTP (Cache-Control) en Web/API
    CACHE: ["devops-2", "web-3"],
    DELEGATION: ["patterns-2", "poo-3"],
    // #186 Autre angle : l'instruction SQL en SQL, la méthode HTTP idempotente en Web/API
    DELETE: ["sql-1", "web-2"],
    FABRIQUE: ["patterns-1", "poo-3"],
    INJECTION: ["patterns-3", "sql-3"],
    LOG: ["devops-1", "git-1"],
    // #186 Autre angle : la requête SQL en SQL, le message HTTP du client en Web/API
    REQUETE: ["sql-1", "web-1"],
    // #194 Autre angle : le rôle Ansible (dossier de tâches réutilisable) en IaC, le rôle d'un utilisateur (droits) en Sécurité
    ROLE: ["iac-2", "securite-1"],
    ROLLBACK: ["devops-3", "sql-3"],
    // #194 Autre angle : la condition d'une tâche Ansible en IaC, `when(...)` de Mockito en Tests
    WHEN: ["iac-3", "tests-2"],
    SINGLETON: ["patterns-1", "poo-3"],
  });
});

test("#184 les définitions ne dépassent pas 90 caractères (hors code)", () => {
  const long = [];
  for (const g of grids) for (const w of g.words) if (!w.clue.includes("`") && w.clue.length > 90) long.push(`${g.theme}-${g.level} ${w.answer}`);
  assert.deepEqual(long, []);
});
