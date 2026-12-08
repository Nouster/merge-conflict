---
mot: PRIMAIRE
titre: Clé primaire
niveau: 2
voir_aussi: [CLE, ETRANGERE, UNIQUE]
docs:
  - titre: Documentation PostgreSQL – Primary Keys
    url: https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-PRIMARY-KEYS
defis:
  - affirmation: "Une table n'a qu'une seule clé primaire."
    reponse: vrai
    explication: "Pour une autre colonne unique, on ajoute `UNIQUE`."
    phrase: "Unique, jamais NULL, une seule par table."
  - affirmation: "Une donnée métier comme le nom fait une bonne clé primaire."
    reponse: faux
    explication: "Elle peut changer."
    phrase: "Prendre une donnée métier qui peut changer (email, nom) comme clé primaire."
---

## Définition

La **clé primaire** identifie chaque ligne de façon sûre : elle est **unique** et **jamais NULL**. Une table n'en a qu'une ; c'est elle que les clés étrangères des autres tables référencent.

## Analogie

Le numéro de sécurité sociale : deux personnes peuvent avoir le même nom, jamais le même numéro.

## En pratique

```sql
CREATE TABLE client (
  id INTEGER PRIMARY KEY,   -- unique et jamais NULL
  nom TEXT NOT NULL
);
INSERT INTO client (id, nom) VALUES (1, 'Ada');
```

## Pièges courants

- Prendre une donnée métier qui peut changer (email, nom) comme clé primaire.
- Croire qu'une table peut en avoir deux : on ajoute plutôt une contrainte UNIQUE.

## À retenir

- Unique, jamais NULL, une seule par table.
- Souvent un identifiant technique (`id`).
