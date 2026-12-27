---
mot: DOC
titre: DOC
niveau: 1
voir_aussi: [DATABASE, SQL, SQLITE]
docs:
  - titre: Documentation PostgreSQL – Sommaire
    url: https://www.postgresql.org/docs/current/
defis:
  - affirmation: "La documentation d'une version de SQLite décrit fidèlement MySQL ou PostgreSQL."
    reponse: faux
    explication: "Chaque SGBD a sa syntaxe, ses types et ses fonctions : il faut lire la doc du bon produit et de la bonne version."
    phrase: "Lire la doc d'un autre SGBD ou d'une autre version : une fonction peut exister ailleurs et pas ici."
  - affirmation: "La documentation officielle est la référence à consulter avant de deviner une syntaxe."
    reponse: vrai
    explication: "Elle décrit les options exactes, avec les limites et les différences de version."
    phrase: "La doc officielle est la référence."
---

## Définition

La **doc** (documentation) est la référence officielle d'un SGBD : syntaxe exacte, types, fonctions et options, version par version. Elle répond à la question « est-ce que cette commande existe chez moi ? ».

## Analogie

Le mode d'emploi d'un appareil. Un tutoriel est un ami qui le montre ; la notice dit ce qui marche vraiment sur ce modèle.

## En pratique

```text
SELECT version();          -- PostgreSQL et MySQL : version du serveur
SELECT sqlite_version();   -- SQLite : version de la bibliothèque
```

Avant de chercher une syntaxe, noter la version, puis ouvrir la page correspondante.

## Pièges courants

- Lire la doc d'un autre SGBD ou d'une autre version : une fonction peut exister ailleurs et pas ici.
- Se fier à un tutoriel trouvé au hasard plutôt qu'à la doc officielle.

## À retenir

- La doc officielle est la référence.
- Vérifier le SGBD et la version.
- Chercher le mot-clé dans la doc avant de tester.
