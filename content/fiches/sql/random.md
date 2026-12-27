---
mot: RANDOM
titre: RANDOM
niveau: 2
voir_aussi: [SEED, SAMPLE, ORDER]
docs:
  - titre: Documentation SQLite – Fonctions de base
    url: https://www.sqlite.org/lang_corefunc.html
defis:
  - affirmation: "`RANDOM()` renvoie toujours un nombre entre 0 et 1, dans toutes les bases."
    reponse: faux
    explication: "Dans SQLite, il renvoie un entier sur 64 bits, et non un nombre entre 0 et 1."
    phrase: "Croire que `RANDOM()` renvoie un nombre entre 0 et 1 partout : c'est vrai dans PostgreSQL, pas dans SQLite."
  - affirmation: "`ORDER BY RANDOM() LIMIT 1` tire une ligne au hasard."
    reponse: vrai
    explication: "Le tri met les lignes dans un ordre aléatoire, et `LIMIT 1` n'en garde qu'une."
    phrase: "`ORDER BY RANDOM() LIMIT 1` tire une ligne au hasard."
---

## Définition

**`RANDOM()`** produit une valeur au hasard. PostgreSQL la donne entre 0 et 1 ; SQLite renvoie un entier sur 64 bits. Utilisée dans un `ORDER BY`, elle mélange les lignes, et `LIMIT 1` en garde une seule.

## Analogie

Mélanger un paquet de cartes puis en prendre une.

## En pratique

```sql
CREATE TABLE client (nom TEXT);
INSERT INTO client VALUES ('Ada'), ('Alan'), ('Grace');

SELECT nom FROM client ORDER BY RANDOM() LIMIT 1;  -- un nom au hasard
```

## Pièges courants

- Croire que `RANDOM()` renvoie un nombre entre 0 et 1 partout : c'est vrai dans PostgreSQL, pas dans SQLite.
- Trier toute une grande table au hasard pour en prendre une : la base doit tout lire.

## À retenir

- `ORDER BY RANDOM() LIMIT 1` tire une ligne au hasard.
- Le nombre obtenu dépend de la base.
