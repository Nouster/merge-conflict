---
mot: PRIMARY
titre: PRIMARY
niveau: 1
voir_aussi: [UNIQUE, CONTRAINTE, CHECK]
docs:
  - titre: Documentation SQLite – CREATE TABLE
    url: https://www.sqlite.org/lang_createtable.html
defis:
  - affirmation: "Une table peut avoir plusieurs clés primaires."
    reponse: faux
    explication: "Une table n'a qu'une seule clé primaire, qui peut toutefois regrouper plusieurs colonnes."
    phrase: "Une seule clé primaire par table."
  - affirmation: "Une clé primaire ne peut pas contenir deux fois la même valeur."
    reponse: vrai
    explication: "La base refuse le doublon pour garantir l'identification unique des lignes."
    phrase: "Chaque ligne a une clé primaire unique."
---

## Définition

La **clé primaire** (`PRIMARY KEY`) désigne la colonne, ou l'ensemble de colonnes, qui identifie chaque ligne de façon unique. Une table n'a qu'une seule clé primaire.

## Analogie

C'est le numéro de sécurité sociale : deux personnes n'en ont jamais le même, et il ne change pas.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
INSERT INTO client (id, nom) VALUES (1, 'Ada');

SELECT * FROM client WHERE id = 1;
```

## Pièges courants

- Croire que `PRIMARY KEY` est une simple étiquette : la base refuse les doublons.
- Prendre un nom ou une adresse e-mail comme clé, alors que ces valeurs peuvent changer.

## À retenir

- Chaque ligne a une clé primaire unique.
- Une seule clé primaire par table.
- Choisir une valeur stable, souvent un entier automatique.
