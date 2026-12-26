---
mot: SCRIPT
titre: SCRIPT
niveau: 1
voir_aussi: [DUMP, BATCH, TERMINAL]
docs:
  - titre: Documentation PostgreSQL – psql
    url: https://www.postgresql.org/docs/current/app-psql.html
defis:
  - affirmation: "Un script SQL s'exécute toujours dans une seule transaction automatiquement."
    reponse: faux
    explication: "Rien ne l'impose : sans BEGIN et COMMIT, chaque ordre peut être validé seul."
    phrase: "Un script n'est pas automatiquement une transaction."
  - affirmation: "Un script rassemble des commandes dans un fichier pour les relancer."
    reponse: vrai
    explication: "C'est l'intérêt d'un script : rejouer les mêmes étapes."
    phrase: "Un script rassemble des commandes dans un fichier pour les relancer."
---

## Définition

Un **script** est un fichier qui enchaîne plusieurs commandes SQL, à lancer d'un coup. Il permet de rejouer les mêmes étapes, par exemple pour créer une base.

## Analogie

Une recette écrite : on la suit dans l'ordre, et on peut la refaire à l'identique le lendemain.

## En pratique

```text
-- creer.sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO client (nom) VALUES ('Ada');
```

```text
sqlite3 boutique.db < creer.sql
```

## Pièges courants

- Croire qu'une erreur arrête tout : selon l'outil, les ordres déjà passés restent.
- Mettre des mots de passe en clair dans un script versionné.

## À retenir

- Un script n'est pas automatiquement une transaction.
- Un script rassemble des commandes dans un fichier pour les relancer.
- Pour une annulation complète, l'encadrer d'une transaction.
