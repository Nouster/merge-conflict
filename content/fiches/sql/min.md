---
mot: MIN
titre: MIN
niveau: 1
voir_aussi: [MAX, AVG, SUM]
docs:
  - titre: Documentation SQLite – Fonctions d'agrégat
    url: https://www.sqlite.org/lang_aggfunc.html
defis:
  - affirmation: "`MIN` ne marche que sur des nombres."
    reponse: faux
    explication: "Elle marche aussi sur du texte et des dates : la première dans l'ordre."
    phrase: "Sur du texte ou des dates, elle renvoie la première dans l'ordre."
  - affirmation: "Avec plusieurs arguments, `min(a, b)` renvoie le plus petit des deux."
    reponse: vrai
    explication: "C'est alors une fonction simple, pas un agrégat."
    phrase: "Avec plusieurs arguments, `min(a, b)` renvoie le plus petit des deux."
---

## Définition

**`MIN(colonne)`** renvoie la **plus petite valeur** d'une colonne. Elle marche sur les nombres, les textes et les dates.

## Analogie

Le chrono le plus rapide d'une course : on parcourt tous les temps et on garde le plus petit.

## En pratique

```sql
CREATE TABLE produit (nom TEXT, prix REAL);
INSERT INTO produit VALUES ('Stylo', 2), ('Sac', 35), ('Livre', 18);
SELECT MIN(prix) FROM produit;   -- 2
SELECT MIN(nom) FROM produit;    -- Livre : premier dans l'ordre alphabétique
SELECT min(4, 9);                -- 4
```

## Pièges courants

- Croire qu'elle renvoie toute la ligne : elle ne renvoie que la valeur.
- Oublier qu'elle ignore les `NULL`.

## À retenir

- `MIN` renvoie la plus petite valeur d'une colonne.
- Sur du texte ou des dates, elle renvoie la première dans l'ordre.
- Avec plusieurs arguments, `min(a, b)` renvoie le plus petit des deux.
