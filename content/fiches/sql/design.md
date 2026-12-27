---
mot: DESIGN
titre: DESIGN
niveau: 2
voir_aussi: [MODELING, SCHEMA, NORMALISATION]
docs:
  - titre: Documentation PostgreSQL – Définition des données
    url: https://www.postgresql.org/docs/current/ddl.html
defis:
  - affirmation: "Une table qui mélange plusieurs sujets est une bonne conception."
    reponse: faux
    explication: "Elle accumule les doublons et complique les requêtes ; on sépare les sujets en tables."
    phrase: "Créer une table « fourre-tout » qui mélange plusieurs sujets : les doublons s'accumulent."
  - affirmation: "Concevoir le schéma avant de coder les requêtes."
    reponse: vrai
    explication: "Le schéma décide de la forme des données et des requêtes possibles."
    phrase: "Concevoir le schéma avant de coder les requêtes."
---

## Définition

Le **design** d'une base (conception du schéma) décide des tables, des colonnes, des types et des clés avant d'écrire la moindre requête. Une conception faite à la va-vite se paie ensuite par des données dupliquées et des requêtes compliquées.

## Analogie

Dessiner les plans d'une maison avant de poser les murs : déplacer une cloison après coup coûte cher.

## En pratique

```sql
CREATE TABLE auteur (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
CREATE TABLE livre (
  id INTEGER PRIMARY KEY,
  titre TEXT NOT NULL,
  auteur_id INTEGER NOT NULL REFERENCES auteur(id)
);
```

## Pièges courants

- Créer une table « fourre-tout » qui mélange plusieurs sujets : les doublons s'accumulent.
- Oublier les clés étrangères : dans SQLite, elles ne sont vérifiées qu'avec `PRAGMA foreign_keys = ON`.

## À retenir

- Concevoir le schéma avant de coder les requêtes.
- Une clé étrangère relie une table à une autre.
