---
mot: REGCLASS
titre: REGCLASS
niveau: 2
voir_aussi: [CAST, CATALOG]
docs:
  - titre: Documentation PostgreSQL – types d'identifiants d'objet
    url: https://www.postgresql.org/docs/current/datatype-oid.html
defis:
  - affirmation: "regclass est un type standard que tous les moteurs connaissent."
    reponse: faux
    explication: "C'est un type propre à PostgreSQL."
    phrase: "Penser que le type existe dans SQLite ou MySQL : c'est une particularité de PostgreSQL."
  - affirmation: "`'nom'::regclass` renvoie l'identifiant interne de la table."
    reponse: vrai
    explication: "Le nom est converti en OID, le numéro interne que la base utilise pour la table."
    phrase: "`'nom'::regclass` renvoie l'identifiant interne de la table."
---

## Définition

**`REGCLASS`** est un type PostgreSQL qui convertit le nom d'une table en son identifiant interne, l'OID. On s'en sert surtout pour interroger les catalogues système, car une table renommée garde le même identifiant.

## Analogie

Le numéro de sécurité sociale d'une personne : son nom peut changer, son identifiant reste.

## En pratique

```text
-- PostgreSQL
SELECT 'client'::regclass;         -- OID de la table client
SELECT 'client'::regclass::oid;    -- le même identifiant, affiché comme nombre
```

## Pièges courants

- Croire que `regclass` est un simple texte : la conversion échoue si la table n'existe pas.
- Penser que le type existe dans SQLite ou MySQL : c'est une particularité de PostgreSQL.

## À retenir

- `'nom'::regclass` renvoie l'identifiant interne de la table.
- Le type sert aux requêtes sur les catalogues système.
- Le nom d'une table peut changer, son OID non.
