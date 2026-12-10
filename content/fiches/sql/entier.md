---
mot: ENTIER
titre: Entier
niveau: 1
voir_aussi: [TYPE, TEXTE, CREATE]
docs:
  - titre: Documentation SQLite – Types de données
    url: https://www.sqlite.org/datatype3.html
defis:
  - affirmation: "`7 / 2` vaut 3,5 en SQL quand les deux nombres sont des entiers."
    reponse: faux
    explication: "La division entière tronque : 3. On écrit `7 / 2.0` pour 3,5."
    phrase: "Diviser deux entiers et attendre une décimale : `7 / 2` donne 3."
  - affirmation: "Un identifiant se range en général dans une colonne `INTEGER`."
    reponse: vrai
    explication: "Il se compare et se trie vite."
    phrase: "Un identifiant se range en général dans une colonne `INTEGER`."
---

## Définition

Un **entier** est un nombre **sans partie décimale**. En SQL, le type s'appelle **`INTEGER`** : âges, quantités, identifiants.

## Analogie

Les marches d'un escalier : on est sur la 3e ou la 4e, jamais sur la 3,5e.

## En pratique

```sql
CREATE TABLE stock (produit TEXT, quantite INTEGER);
INSERT INTO stock VALUES ('Stylo', 7);
SELECT quantite / 2, quantite / 2.0 FROM stock;   -- 3 et 3.5
```

## Pièges courants

- Diviser deux entiers et attendre une décimale : `7 / 2` donne 3.
- Ranger un prix en entier : les centimes disparaissent.

## À retenir

- `INTEGER` range les nombres sans virgule.
- Un identifiant se range en général dans une colonne `INTEGER`.
