---
mot: LIAISON
titre: Table de liaison
niveau: 2
voir_aussi: [ETRANGERE, CARDINALITE, COMPOSEE]
docs:
  - titre: Documentation SQLite – Clés étrangères
    url: https://www.sqlite.org/foreignkeys.html
defis:
  - affirmation: "Pour relier élèves et cours en plusieurs-à-plusieurs, on met une colonne `cours_id` dans `eleve`."
    reponse: faux
    explication: "Un élève suit plusieurs cours : il faut une table de liaison."
    phrase: "Le plusieurs-à-plusieurs passe par une table de liaison."
  - affirmation: "Une table de liaison peut porter ses propres colonnes."
    reponse: vrai
    explication: "La note d'un élève dans un cours, par exemple."
    phrase: "Une table de liaison peut porter ses propres colonnes."
---

## Définition

Une **table de liaison** relie deux tables en **plusieurs-à-plusieurs**. Elle contient une clé étrangère vers chacune, et souvent une clé primaire faite des deux.

## Analogie

Le registre des inscriptions d'un club : une ligne par paire « adhérent, activité ».

## En pratique

```sql
CREATE TABLE eleve (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE cours (id INTEGER PRIMARY KEY, titre TEXT);
CREATE TABLE inscription (
  eleve_id INTEGER REFERENCES eleve(id),
  cours_id INTEGER REFERENCES cours(id),
  note REAL,
  PRIMARY KEY (eleve_id, cours_id)
);
```

## Pièges courants

- Ranger une liste d'identifiants dans une seule colonne (`'1,4,7'`) : impossible à joindre proprement.
- Oublier la clé primaire sur le couple : la même inscription peut être saisie deux fois.

## À retenir

- Le plusieurs-à-plusieurs passe par une table de liaison.
- Une table de liaison peut porter ses propres colonnes.
