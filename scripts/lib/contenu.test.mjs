import { test } from "node:test";
import assert from "node:assert/strict";

// #184 Mots présents dans plusieurs branches : seulement ceux décidés, avec des notions ou des niveaux différents
import { readContentGrids } from "./content.mjs";
// #260 Toutes les grilles du contenu (grille 1 et grilles suivantes d'un niveau)
const grids = readContentGrids(new URL("../../", import.meta.url).pathname).map((g) => ({ ...g.src, id: g.id }));

test("#184 un mot n'est partagé entre branches que s'il a été décidé", () => {
  // #260 Un mot peut revenir dans plusieurs grilles d'une même branche (révision) : on compte les branches, avec la première grille de chacune
  const where = new Map();
  for (const g of grids) for (const w of g.words) if (!(where.get(w.answer) ?? []).some((id) => id.startsWith(`${g.theme}-`))) where.set(w.answer, [...(where.get(w.answer) ?? []), g.id]);
  const shared = Object.fromEntries([...where].filter(([, l]) => l.length > 1).map(([a, l]) => [a, l.sort()]));
  assert.deepEqual(shared, {
    // #186 Autre angle : cache de CI en DevOps, cache HTTP (Cache-Control) en Web/API
    // #178 POO niveau 1 : notions de base de Java, déjà vues sous un autre angle ailleurs (Ansible, SQL, Tests, DevOps)
    BOUCLE: ["iac-2", "poo-1-4"],
    IMPORT: ["iac-3", "poo-1-3"],
    INDEX: ["poo-1-4", "sql-2"],
    NULL: ["poo-1-2", "sql-2"],
    PARAMETRE: ["poo-1-2", "tests-2"],
    TYPE: ["poo-1-2", "sql-1"],
    VARIABLE: ["devops-2", "poo-1-2"],
    // #178 POO niveau 2 : la collection Java (interface), la classe interne (`INNER JOIN` en SQL)
    COLLECTION: ["iac-2", "poo-2-4"],
    INNER: ["poo-2-5", "sql-2"],
    // #178 POO niveau 3 : l'alias de deux références (`AS` en SQL), `clone()` d'un objet (`git clone`), le contrat d'une méthode (contrat de test)
    ALIAS: ["poo-3-3", "sql-2"],
    CLONE: ["git-1", "poo-3-3"],
    CONTRAT: ["poo-3-5", "tests-3"],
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
    // SQL, grilles 2 à 5 : le type booléen d'une colonne, `CAST` de SQL (conversion de type Java en POO), le `COMMIT` d'une transaction (`git commit`), le CRUD en SQL (opérations HTTP en Web/API), `DEFAULT` d'une colonne (méthode `default` en POO), la dépendance fonctionnelle (dépendance d'une classe en POO), le pool de connexions (pool d'objets en Patterns)
    BOOLEEN: ["poo-1-4", "sql-1-3"],
    CAST: ["poo-2", "sql-2-2"],
    COMMIT: ["git-1", "sql-3-3"],
    CRUD: ["sql-1-5", "web-2"],
    DEFAULT: ["poo-3", "sql-1-3"],
    DEPENDANCE: ["poo-2-2", "sql-2-5"],
    POOL: ["patterns-2", "sql-3-5"],
  });
});

test("#184 les définitions ne dépassent pas 90 caractères (hors code)", () => {
  const long = [];
  for (const g of grids) for (const w of g.words) if (!w.clue.includes("`") && w.clue.length > 90) long.push(`${g.id} ${w.answer}`);
  assert.deepEqual(long, []);
});
