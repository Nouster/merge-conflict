---
mot: TEMP
titre: TEMP
niveau: 2
voir_aussi: [CREATE, CONNECTION]
docs:
  - titre: Documentation SQLite – CREATE TABLE
    url: https://www.sqlite.org/lang_createtable.html
defis:
  - affirmation: "« Une table `TEMP` reste visible pour toutes les connexions. »"
    reponse: faux
    explication: "Elle n'existe que dans la session qui l'a créée."
    phrase: "Une table `TEMP` n'est visible que dans la session qui l'a créée."
  - affirmation: "« `CREATE TEMP TABLE` crée une table qui disparaît à la fin de la session. »"
    reponse: vrai
    explication: "C'est sa durée de vie."
    phrase: "`CREATE TEMP TABLE` crée une table qui disparaît à la fin de la session."
---

## Définition

Le mot **`TEMP`** (ou `TEMPORARY`) rend une table **limitée à la session** : elle sert de brouillon pendant un traitement. `CREATE TEMP TABLE` crée une table qui disparaît à la fin de la session.

## Analogie

Un brouillon sur la table de travail : on le jette en partant, le classeur officiel n'en garde pas trace.

## En pratique

```sql
CREATE TEMP TABLE brouillon (id INTEGER, note TEXT);
INSERT INTO brouillon VALUES (1, 'test');
SELECT COUNT(*) FROM brouillon;  -- 1
```

## Pièges courants

- Une table `TEMP` n'est visible que dans la session qui l'a créée : une autre connexion ne la voit pas.
- SQL Server écrit `#brouillon` au lieu de `TEMP` : la syntaxe change selon le SGBD.

## À retenir

- Une table `TEMP` n'est visible que dans la session qui l'a créée.
- `CREATE TEMP TABLE` crée une table qui disparaît à la fin de la session.
- Une table temporaire évite de polluer le schéma avec des tables de travail.
