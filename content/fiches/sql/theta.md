---
mot: THETA
titre: THETA
niveau: 3
voir_aussi: ["JOIN", "HASH", "CARTESIAN"]
docs:
  - titre: "Wikipédia – Jointure (SQL)"
    url: https://en.wikipedia.org/wiki/Join_(SQL)
defis:
  - affirmation: "Une theta-jointure utilise toujours une égalité `=`."
    reponse: faux
    explication: "Elle accepte aussi `<`, `>` ou `<>` : l'égalité n'est qu'un cas particulier."
    phrase: "Une theta-jointure accepte tout opérateur de comparaison : `<`, `>`, `<>` ou `=`."
  - affirmation: "Une theta-jointure est souvent plus coûteuse qu'une jointure sur égalité."
    reponse: vrai
    explication: "Elle ne peut pas utiliser le `Hash Join`, réservé à l'égalité."
    phrase: "Elle est souvent plus coûteuse qu'une jointure sur égalité."
---

## Définition

Une **theta-jointure** relie deux tables avec **un opérateur de comparaison au choix** : `<`, `>`, `<>`, ou même `=` (équijointure). Sans égalité, pas de hachage possible. Elle est souvent plus coûteuse qu'une jointure sur égalité.

## Analogie

Comparer chaque candidat à tous les autres pour trouver ceux qui sont plus chers : on ne peut pas aller directement à une case.

## En pratique

```sql
CREATE TABLE produit (id INTEGER PRIMARY KEY, prix NUMERIC);
INSERT INTO produit VALUES (1, 5), (2, 10), (3, 20);

SELECT a.id AS moins_cher, b.id AS plus_cher
FROM produit a JOIN produit b ON a.prix < b.prix;
```

## Pièges courants

- Oublier la condition `ON` : on obtient un produit cartésien, avec toutes les combinaisons.
- Croire qu'une theta-jointure a les mêmes performances qu'une jointure sur `=` : elle est souvent plus lente.

## À retenir

- Une theta-jointure accepte tout opérateur de comparaison : `<`, `>`, `<>` ou `=`.
- Avec `=`, elle s'appelle une équijointure.
- Sans égalité, elle est souvent plus coûteuse.
- Sans `ON`, c'est un produit cartésien.
