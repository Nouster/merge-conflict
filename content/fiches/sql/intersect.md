---
mot: INTERSECT
titre: INTERSECT
niveau: 3
voir_aussi: [UNION, EXCEPT, SELECT]
docs:
  - titre: Documentation SQLite – SELECT composé
    url: https://www.sqlite.org/lang_select.html#compound_select_statements
defis:
  - affirmation: "Les deux `SELECT` d'un `INTERSECT` peuvent avoir un nombre de colonnes différent."
    reponse: faux
    explication: "Ils doivent avoir le même nombre de colonnes."
    phrase: "Les deux `SELECT` doivent avoir le même nombre de colonnes."
  - affirmation: "`INTERSECT` retire les doublons du résultat."
    reponse: vrai
    explication: "Comme `UNION` sans `ALL`."
    phrase: "`INTERSECT` retire les doublons du résultat."
---

## Définition

**`INTERSECT`** ne garde que les lignes présentes **dans les deux** résultats. Les deux `SELECT` doivent avoir **le même nombre de colonnes**, de types compatibles.

## Analogie

Les amis communs de deux personnes sur un réseau social.

## En pratique

```sql
CREATE TABLE inscrit_judo (nom TEXT);
CREATE TABLE inscrit_piano (nom TEXT);
INSERT INTO inscrit_judo VALUES ('Ada'), ('Alan');
INSERT INTO inscrit_piano VALUES ('Alan'), ('Grace');
SELECT nom FROM inscrit_judo INTERSECT SELECT nom FROM inscrit_piano;   -- Alan
```

## Pièges courants

- Croire qu'il compare seulement la première colonne : il compare des lignes entières.
- Oublier qu'il retire les doublons.

## À retenir

- `INTERSECT` retire les doublons du résultat.
- Les deux `SELECT` doivent avoir le même nombre de colonnes.
