---
mot: OFFSET
titre: OFFSET
niveau: 1
voir_aussi: [LIMIT, ASC]
docs:
  - titre: Documentation SQLite – SELECT (LIMIT et OFFSET)
    url: https://www.sqlite.org/lang_select.html#limitoffset
defis:
  - affirmation: "Avec `OFFSET`, la base ne lit pas les lignes sautées."
    reponse: faux
    explication: "Elle les lit puis les jette : une page lointaine coûte cher."
    phrase: "Croire qu'il est gratuit : les lignes sautées sont lues quand même."
  - affirmation: "`LIMIT 10 OFFSET 20` affiche la troisième page de dix lignes."
    reponse: vrai
    explication: "Il saute 20 lignes puis en garde 10."
    phrase: "`LIMIT 10 OFFSET 20` donne la troisième page de dix lignes."
---

## Définition

**`OFFSET n`** saute les `n` premières lignes du résultat. Avec `LIMIT`, il sert à afficher **une page** : `LIMIT 10 OFFSET 20` donne les lignes 21 à 30.

## Analogie

Feuilleter un catalogue : pour la page 3, on tourne les deux premières.

## En pratique

```sql
CREATE TABLE produit (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO produit (nom) VALUES ('a'), ('b'), ('c'), ('d'), ('e');
SELECT nom FROM produit ORDER BY id LIMIT 2 OFFSET 2;   -- c, d
```

## Pièges courants

- Croire qu'il est gratuit : les lignes sautées sont lues quand même.
- L'utiliser sans `ORDER BY` : les pages changent d'un appel à l'autre.

## À retenir

- `LIMIT 10 OFFSET 20` donne la troisième page de dix lignes.
- On trie toujours avant de paginer.
