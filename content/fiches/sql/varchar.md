---
mot: VARCHAR
titre: VARCHAR
niveau: 1
voir_aussi: [TEXTE, TYPE, CREATE]
docs:
  - titre: Documentation PostgreSQL – Types caractères
    url: https://www.postgresql.org/docs/current/datatype-character.html
defis:
  - affirmation: "SQLite refuse un texte plus long que la taille d'un `VARCHAR`."
    reponse: faux
    explication: "SQLite ignore la taille ; PostgreSQL, lui, la vérifie."
    phrase: "Compter sur SQLite pour vérifier la taille : il ne le fait pas."
  - affirmation: "`VARCHAR(n)` fixe une longueur maximale de `n` caractères."
    reponse: vrai
    explication: "La valeur ne prend que la place qu'elle utilise."
    phrase: "`VARCHAR(n)` fixe une longueur maximale de `n` caractères."
---

## Définition

**`VARCHAR(n)`** est un type **texte à longueur variable**, limité à `n` caractères. La plupart des bases refusent une valeur trop longue.

## Analogie

Un formulaire papier avec 20 cases pour le nom : on en remplit autant qu'il faut, jamais plus de 20.

## En pratique

```sql
CREATE TABLE client (nom VARCHAR(80), code_postal VARCHAR(5));
INSERT INTO client VALUES ('Ada', '69001');
SELECT nom, length(code_postal) FROM client;
```

## Pièges courants

- Compter sur SQLite pour vérifier la taille : il ne le fait pas.
- Choisir une taille au hasard : elle se décide selon le métier.

## À retenir

- `VARCHAR(n)` fixe une longueur maximale de `n` caractères.
- SQLite l'accepte mais ne vérifie pas la longueur.
