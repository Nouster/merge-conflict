---
mot: INTEGER
titre: INTEGER
niveau: 1
voir_aussi: ["BIGINT", "FLOAT", "DECIMAL"]
docs:
  - titre: "Documentation PostgreSQL – Types numériques"
    url: https://www.postgresql.org/docs/current/datatype-numeric.html
defis:
  - affirmation: "INTEGER stocke des nombres sans virgule."
    reponse: vrai
    explication: "Un entier n’a pas de partie décimale."
    phrase: "INTEGER = nombre sans virgule."
  - affirmation: "Diviser deux entiers donne toujours un résultat décimal."
    reponse: faux
    explication: "Entre deux entiers, la division est entière et tronque."
    phrase: "Diviser deux entiers en s’attendant à une décimale : la partie décimale disparaît."
---

## Définition

Le type **INTEGER** stocke des nombres entiers, sans virgule. Sa taille est limitée : en PostgreSQL, environ ±2,1 milliards ; au-delà, on prend BIGINT.

## Analogie

Un compteur de pas : il compte des unités entières, jamais une moitié de pas.

## En pratique

```sql
CREATE TABLE stock (id INTEGER PRIMARY KEY, quantite INTEGER NOT NULL);
INSERT INTO stock (quantite) VALUES (12);

-- Division entière : 12 / 5 donne 2, pas 2,4
SELECT quantite / 5 AS paquets FROM stock;
```

## Pièges courants

- Diviser deux entiers en s’attendant à une décimale : la partie décimale disparaît.
- Dépasser la taille de l’INTEGER : prendre BIGINT pour les grands nombres.

## À retenir

- INTEGER = nombre sans virgule.
- La division entière tronque.
- Pour plus grand, BIGINT.
