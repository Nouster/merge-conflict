---
mot: DOMAIN
titre: DOMAIN
niveau: 2
voir_aussi: [TYPE, CHECK, CONSTRAINT]
docs:
  - titre: Documentation PostgreSQL – CREATE DOMAIN
    url: https://www.postgresql.org/docs/current/sql-createdomain.html
defis:
  - affirmation: "Un domaine crée une nouvelle table."
    reponse: faux
    explication: "C'est un type réutilisable, pas une table."
    phrase: "Type personnalisé qui ajoute des règles à un type existant."
  - affirmation: "Un domaine peut imposer un `CHECK` sur les valeurs de chaque colonne qui l'utilise."
    reponse: vrai
    explication: "Ses règles s'appliquent à chaque colonne qui l'utilise."
    phrase: "Ses règles s'appliquent à chaque colonne qui l'utilise."
---

## Définition

Un **domaine** (`DOMAIN`) est un type personnalisé fondé sur un type existant, avec des règles comme un `CHECK`. On le réutilise ensuite dans plusieurs colonnes, et la règle s'applique partout.

## Analogie

C'est un tampon officiel : il marque chaque document avec la même règle. L'analogie s'arrête là : le tampon ne change pas le papier, alors qu'un domaine garde le type de base.

## En pratique

```text
-- PostgreSQL
CREATE DOMAIN code_postal AS CHAR(5)
  CHECK (VALUE ~ '^[0-9]{5}$');

CREATE TABLE client (
  id INTEGER PRIMARY KEY,
  cp code_postal  -- la règle s'applique ici
);
```

## Pièges courants

- Croire qu'un domaine est une table : c'est un type.
- Penser qu'on peut changer la règle d'un seul endroit sans effet ailleurs : toutes les colonnes qui l'utilisent sont concernées.

## À retenir

- Domaine = type réutilisable avec des règles.
- Il garde le type de base, comme `CHAR(5)`.
- Une règle dans le domaine vaut pour toutes les colonnes qui l'utilisent.
- Type personnalisé qui ajoute des règles à un type existant.
- Ses règles s'appliquent à chaque colonne qui l'utilise.
