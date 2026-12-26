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
    // Spring Boot niveaux suivants : vocabulaire vu sous un autre angle (le framework, pas le concept général)
    RUNNER: ["devops-2", "git-1-3", "spring-3"],
    PROBE: ["devops-3", "spring-3-5"],
    TRACE: ["devops-3", "spring-3-2"],
    CONFIGMAP: ["devops-3-2", "spring-3-5"],
    TAG: ["git-1", "spring-3-2"],
    DEFAULTS: ["iac-2-2", "spring-3"],
    ORDRE: ["patterns-2-2", "spring-3"],
    FLUX: ["patterns-3-5", "spring-3-3"],
    CLASSPATH: ["poo-1-3", "spring-3"],
    THREAD: ["git-1-2", "poo-3-4", "spring-3-3"],
    EXECUTOR: ["poo-3-4", "spring-3-3"],
    BACKOFF: ["spring-3", "web-3-3"],
    PORT: ["spring-3", "web-1"],
    DEADLOCK: ["spring-3-4", "sql-3"],
    // Spring Boot niveaux suivants : vocabulaire vu sous un autre angle (le framework, pas le concept général)
    INIT: ["git-1-5", "spring-2"],
    TOKEN: ["git-1-4", "spring-2-4"],
    FETCH: ["git-1", "spring-2-3"],
    CONFIGURATION: ["iac-1-5", "spring-2"],
    DESTROY: ["iac-3", "spring-2"],
    PROXY: ["patterns-2", "spring-2"],
    PROTOTYPE: ["patterns-2", "spring-2"],
    LAZY: ["patterns-3", "spring-2"],
    DTO: ["patterns-3", "spring-2-2"],
    CYCLE: ["patterns-3-3", "spring-2"],
    PROJECTION: ["patterns-3-5", "spring-2-3"],
    VALIDATION: ["spring-2-2", "tests-1-5"],
    ADVICE: ["spring-2-2", "web-2-4"],
    PAGINATION: ["spring-2-2", "web-2"],
    CORS: ["spring-2-2", "web-3"],
    IDEMPOTENT: ["spring-2-2", "web-2"],
    TRANSACTION: ["spring-2-3", "sql-3"],
    CASCADE: ["spring-2-3", "sql-3"],
    RELATION: ["spring-2-3", "sql-2-5"],
    SESSION: ["git-1", "spring-2-4", "web-2"],
    STATELESS: ["spring-2-4", "web-3-5"],
    MOCKMVC: ["spring-2-5", "tests-3-2"],
    ASSERTJ: ["spring-2-5", "tests-3"],
    FIXTURE: ["spring-2-5", "tests-2"],
    JUNIT: ["spring-2-5", "tests-1"],
    // Spring Boot niveau 1 : le vocabulaire de Spring, vu sous un autre angle (le framework, pas le concept général)
    ARTEFACT: ["devops-2", "spring-1"],
    MAVEN: ["devops-2", "spring-1"],
    YAML: ["devops-2", "spring-1-4"],
    ENVIRONNEMENT: ["devops-2", "spring-1-4"],
    MAPPING: ["devops-2-4", "spring-1-3"],
    SERVICE: ["devops-3-2", "spring-1-2"],
    DATASOURCE: ["iac-2-5", "spring-1-5"],
    CONTEXTE: ["patterns-1-2", "spring-1"],
    REPOSITORY: ["patterns-3", "spring-1-5"],
    IOC: ["patterns-3-3", "spring-1-2"],
    BEAN: ["patterns-3-3", "spring-1"],
    SPRING: ["patterns-3-3", "spring-1"],
    ACTUATOR: ["securite-3-5", "spring-1-4"],
    TOMCAT: ["spring-1", "web-2-4"],
    ANNOTATION: ["spring-1", "tests-1"],
    SCAN: ["spring-1-2", "sql-3-4"],
    ENDPOINT: ["spring-1-3", "web-2"],
    REST: ["spring-1-3", "web-2"],
    JSON: ["spring-1-3", "web-1"],
    STATUT: ["spring-1-3", "web-1"],
    CORPS: ["spring-1-3", "web-1"],
    PROFIL: ["spring-1-4", "tests-3-2"],
    DEVTOOLS: ["spring-1-4", "web-1-4"],
    TABLE: ["spring-1-5", "sql-1"],
    // #186 Autre angle : cache de CI en DevOps, cache HTTP (Cache-Control) en Web/API
    // #178 POO niveau 1 : notions de base de Java, déjà vues sous un autre angle ailleurs (Ansible, SQL, Tests, DevOps)
    VARIABLE: ["devops-2", "poo-1-2"],
    // #178 Git niveau 1 : vocabulaire de base déjà vu sous un autre angle (SQL, Web/API, IaC, Sécurité, DevOps, POO)
    ALIAS: ["git-1-3", "poo-3-3", "sql-2"],
    HOTE: ["git-2-4", "iac-1"],
    HTTPS: ["git-1-5", "securite-1"],
    PATCH: ["git-1-2", "web-2"],
    SERVEUR: ["devops-1", "git-2-4"],
    SSH: ["git-1", "iac-1"],
    VERSION: ["devops-1", "git-1-5"],
    // #178 Git niveaux 2 et 3 : une release (DevOps), un modèle (patterns), une clé (SQL), un secret ou une rotation (DevOps, Sécurité), une signature (POO)
    RELEASE: ["devops-1", "git-1-3"],
    SECRET: ["devops-3", "git-1"],
    TEMPLATE: ["git-1-5", "patterns-3"],
    // #178 POO niveau 2 : la collection Java (interface), la classe interne (`INNER JOIN` en SQL)
    COLLECTION: ["iac-2", "poo-2-4"],
    INNER: ["poo-2-5", "sql-2"],
    // #178 POO niveau 3 : l'alias de deux références (`AS` en SQL), `clone()` d'un objet (`git clone`), le contrat d'une méthode (contrat de test)
    CLONE: ["git-1-2", "poo-3-3"],
    CONTRAT: ["poo-3-5", "spring-2-2", "tests-3"],
    CACHE: ["devops-2", "spring-3-4", "web-3"],
    DELEGATION: ["patterns-2", "poo-3"],
    // #186 Autre angle : l'instruction SQL en SQL, la méthode HTTP idempotente en Web/API
    DELETE: ["sql-1", "web-2"],
    FABRIQUE: ["patterns-1", "poo-3"],
    INJECTION: ["patterns-3", "spring-1-2", "sql-3"],
    LOG: ["devops-1", "git-1-2"],
    // #186 Autre angle : la requête SQL en SQL, le message HTTP du client en Web/API
    REQUETE: ["sql-1", "web-1"],
    // #194 Autre angle : le rôle Ansible (dossier de tâches réutilisable) en IaC, le rôle d'un utilisateur (droits) en Sécurité
    ROLE: ["iac-2", "securite-1", "spring-2-4"],
    ROLLBACK: ["devops-3", "spring-3-4", "sql-3"],
    // #194 Autre angle : la condition d'une tâche Ansible en IaC, `when(...)` de Mockito en Tests
    WHEN: ["iac-3", "tests-2"],
    SINGLETON: ["patterns-1", "poo-3", "spring-2"],
    // SQL, grilles 2 à 5 : le type booléen d'une colonne, `CAST` de SQL (conversion de type Java en POO), le `COMMIT` d'une transaction (`git commit`), le CRUD en SQL (opérations HTTP en Web/API), `DEFAULT` d'une colonne (méthode `default` en POO), la dépendance fonctionnelle (dépendance d'une classe en POO), le pool de connexions (pool d'objets en Patterns), le journal d'audit des données (audit des signatures en Git), la base de données (base d'un rebase en Git), `DROP TABLE` (`drop` d'un rebase interactif en Git), le marqueur `?` d'une requête préparée (marqueurs de conflit en Git)
    CAST: ["poo-2", "sql-2-2"],
    COMMIT: ["git-1-4", "sql-3-3"],
    CRUD: ["spring-1-5", "sql-1-5", "web-2"],
    DEFAULT: ["poo-3", "sql-1-3"],
    DROP: ["git-3-3", "sql-1-3"],
    DEPENDANCE: ["poo-2-2", "sql-2-5"],
    MARQUEUR: ["git-2-2", "sql-3-5"],
    POOL: ["patterns-2", "spring-3-4", "sql-3-5"],
    // #178 Patterns niveau 3 : le jeton lu par l'Interprète (analyse lexicale), le jeton d'authentification en Sécurité
    JETON: ["patterns-3-2", "securite-1"],
    // #615 Git niveau 1 en grilles croisées : le même mot sous l'angle de Git et des forges (option, compte, ticket, réglage)
    PIPELINE: ["devops-1", "git-1-3"],
    JOB: ["devops-1", "git-1-3"],
    WORKFLOW: ["devops-1", "git-1-3"],
    IMAGE: ["devops-2", "git-1-5"],
    SHELL: ["git-1", "iac-3"],
    LINT: ["git-1", "tests-3"],
    VERSIONING: ["git-1", "web-2"],
    LOGIN: ["git-1-2", "spring-2-4"],
    EVENT: ["git-1-3", "spring-3-3"],
    FILE: ["git-1-3", "patterns-2-4"],
    COMMAND: ["git-1-4", "iac-3"],
    API: ["git-1-4", "web-1"],
    EXPIRATION: ["git-1-4", "securite-2-3"],
    TEST: ["git-1-5", "tests-3-2"],
    STAGING: ["git-1-5", "iac-3-3"],
    TRIGGER: ["git-1-5", "sql-3"],
    GROUP: ["git-1-5", "sql-2-2"],
    FILES: ["git-1-5", "iac-2-3"],
    ROOT: ["git-1-5", "iac-2-5"],
    // #615 Git niveau 1 en grilles croisées : le même mot sous l'angle de Git et des forges (option, compte, ticket, réglage)
    ALL: ["git-1-5", "iac-1-3"],
    SNAPSHOT: ["git-1-2", "tests-3-5"],
    CREATE: ["git-1-5", "sql-1-3"],
    // #615 POO en grilles croisées, réponses en anglais : le même mot sous l'angle du langage Java
    BUILD: ["devops-1", "poo-1"],
    JAR: ["devops-1-3", "poo-1-2"],
    COMPILER: ["devops-1-3", "poo-1-3"],
    RUN: ["devops-2-3", "poo-1-2"],
    REMOVE: ["git-1", "poo-1"],
    SHORT: ["git-1", "poo-1-2"],
    BUG: ["git-1-2", "poo-1-4", "tests-1"],
    SWITCH: ["git-1-2", "poo-1-4"],
    PARENT: ["git-1-2", "poo-1-3"],
    GLOBAL: ["git-1-2", "patterns-1-4", "poo-1-5"],
    MAIN: ["git-1-3", "poo-1-2"],
    COMMENT: ["git-1-3", "poo-1"],
    ACCESS: ["git-1-4", "poo-1-3"],
    STEP: ["git-1-4", "poo-1-3"],
    ADD: ["git-1-5", "poo-1"],
    BASE: ["git-2-2", "poo-1-2", "sql-1-5"],
    INDEX: ["git-3-2", "poo-1-2", "sql-2"],
    SIGNATURE: ["git-3-4", "poo-1-2"],
    STATE: ["iac-2", "poo-1-2"],
    CHILD: ["iac-2-5", "poo-1"],
    INPUT: ["iac-2-5", "poo-1-4"],
    IMPORT: ["iac-3", "poo-1-5", "spring-2"],
    SOURCE: ["patterns-3-5", "poo-1-5", "spring-3"],
    LENGTH: ["poo-1", "sql-2-2"],
    NULL: ["poo-1", "sql-2"],
    DEBUG: ["poo-1-2", "spring-3", "tests-1"],
    TYPE: ["poo-1-3", "sql-1"],
    CASE: ["poo-1-3", "sql-2-2"],
    SCOPE: ["poo-1-3", "securite-3", "spring-2"],
    CONSOLE: ["poo-1-3", "web-1-4"],
    GET: ["poo-1-4", "web-1"],
    PARAMETRE: ["poo-2-3", "tests-2"],
  });
});

test("#184 les définitions ne dépassent pas 90 caractères (hors code)", () => {
  const long = [];
  for (const g of grids) for (const w of g.words) if (!w.clue.includes("`") && w.clue.length > 90) long.push(`${g.id} ${w.answer}`);
  assert.deepEqual(long, []);
});
