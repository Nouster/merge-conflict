---
mot: INT
titre: INT
niveau: 1
voir_aussi: [TYPE, NUMERIC, DECIMAL]
docs:
  - titre: Documentation SQLite – Types de données
    url: https://www.sqlite.org/datatype3.html
defis:
  - affirmation: "Dans SQLite, `12 / 5` renvoie `2.4`."
    reponse: faux
    explication: "Divisier deux entiers donne un entier : le résultat est 2."
    phrase: "Diviser deux entiers donne un entier."
  - affirmation: "Un code postal stocké en `INT` perd son zéro initial."
    reponse: vrai
    explication: "Un entier n'a pas de zéro en tête : 01000 devient 1000."
    phrase: "Un texte d'identifiant (code postal, téléphone) se stocke en `TEXT`."
---

## Définition

**`INT`** (ou `INTEGER`) est le type des nombres entiers, sans virgule. Il convient aux identifiants, aux quantités et aux compteurs.

## Analogie

C'est un compteur de pièces : on compte des unités entières, jamais des demi-pièces.

## En pratique

```sql
CREATE TABLE stock (id INTEGER PRIMARY KEY, quantite INT NOT NULL);
INSERT INTO stock (quantite) VALUES (12);

SELECT id, quantite, quantite / 5 AS paquets
FROM stock;
```

## Pièges courants

- Diviser deux entiers : `12 / 5` donne `2`, pas `2.4`.
- Stocker un code postal ou un numéro avec zéro initial dans un `INT` : le zéro disparaît.

## À retenir

- `INT` stocke des nombres entiers.
- Diviser deux entiers donne un entier.
- Un texte d'identifiant (code postal, téléphone) se stocke en `TEXT`.
