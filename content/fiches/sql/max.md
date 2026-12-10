---
mot: MAX
titre: MAX
niveau: 1
voir_aussi: [MIN, DATE, LIMIT]
docs:
  - titre: Documentation SQLite – Fonctions d'agrégat
    url: https://www.sqlite.org/lang_aggfunc.html
defis:
  - affirmation: "`SELECT nom, MAX(prix)` donne toujours le nom du produit le plus cher, dans toutes les bases."
    reponse: faux
    explication: "C'est une particularité de SQLite ; ailleurs, on trie avec `ORDER BY prix DESC LIMIT 1`."
    phrase: "Compter sur `MAX` pour trouver la ligne entière : pour ça, on trie et on garde une ligne."
  - affirmation: "`MAX` sur une colonne de dates ISO donne la plus récente."
    reponse: vrai
    explication: "L'ordre du texte suit le calendrier."
    phrase: "Sur des dates ISO, `MAX` donne la plus récente."
---

## Définition

**`MAX(colonne)`** renvoie la **plus grande valeur** d'une colonne : le prix le plus haut, la date la plus récente.

## Analogie

Le record du saut en hauteur : de tous les essais, on ne retient que le plus haut.

## En pratique

```sql
CREATE TABLE commande (id INTEGER, jour TEXT);
INSERT INTO commande VALUES (1, '2026-03-02'), (2, '2026-11-20');
SELECT MAX(jour) FROM commande;                  -- 2026-11-20
SELECT id FROM commande ORDER BY jour DESC LIMIT 1;  -- 2 : la ligne entière
```

## Pièges courants

- Compter sur `MAX` pour trouver la ligne entière : pour ça, on trie et on garde une ligne.
- Oublier qu'elle ignore les `NULL`.

## À retenir

- `MAX` renvoie la plus grande valeur d'une colonne.
- Sur des dates ISO, `MAX` donne la plus récente.
