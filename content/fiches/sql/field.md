---
mot: FIELD
titre: FIELD
niveau: 1
voir_aussi: ["TABLE", "TUPLE", "RECORD"]
docs:
  - titre: "Documentation PostgreSQL – Tutoriel"
    url: https://www.postgresql.org/docs/current/tutorial.html
defis:
  - affirmation: "Un champ est la valeur d’une colonne pour une ligne."
    reponse: vrai
    explication: "La colonne définit, le champ est la valeur."
    phrase: "Une colonne définit, un champ est la valeur."
  - affirmation: "En SQL, on dit toujours « champ » et jamais « colonne »."
    reponse: faux
    explication: "En SQL, le terme courant est colonne."
    phrase: "Confondre champ (valeur) et colonne (définition)."
---

## Définition

Un **champ** (en anglais *field*) est la valeur d’une colonne pour un enregistrement. Le mot vient surtout des API de programmation ; en SQL, on parle de colonne.

## Analogie

Une fiche d’adhérent : le champ « ville » contient la ville de cette personne précise.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO client (nom) VALUES ('Ada');

-- Le champ « nom » de la ligne 1
SELECT nom FROM client WHERE id = 1;
```

## Pièges courants

- Confondre champ (valeur) et colonne (définition).
- Croire qu’un champ vide vaut 0 : il peut être NULL.

## À retenir

- Une colonne définit, un champ est la valeur.
- Le champ d’une ligne est une valeur précise.
- En SQL, on dit colonne.
