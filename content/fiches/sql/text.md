---
mot: TEXT
titre: TEXT
niveau: 1
voir_aussi: [VARCHAR, CHAR, LENGTH]
docs:
  - titre: Documentation SQLite – Types de données
    url: https://www.sqlite.org/datatype3.html
defis:
  - affirmation: "Dans SQLite, `'ada' = 'Ada'` est vrai."
    reponse: faux
    explication: "La comparaison d'un texte est sensible à la casse par défaut."
    phrase: "Les comparaisons tiennent compte de la casse."
  - affirmation: "`TEXT` n'a pas de longueur maximale fixée."
    reponse: vrai
    explication: "Un texte peut être aussi long que nécessaire, dans les limites du moteur."
    phrase: "`TEXT` stocke des chaînes sans longueur fixée."
---

## Définition

**`TEXT`** est le type des chaînes de caractères, sans longueur maximale fixée. Il sert aux noms, aux villes et aux descriptions.

## Analogie

C'est une feuille de papier libre : on écrit la longueur qu'il faut, la feuille s'adapte.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (nom, ville) VALUES ('Ada', 'Lyon');

SELECT UPPER(nom) AS nom_majuscule, LENGTH(nom) AS longueur
FROM client;
```

## Pièges courants

- Comparer des textes sans tenir compte de la casse : `'ada'` et `'Ada'` sont différents en SQLite.
- Croire que `VARCHAR(20)` limite vraiment la longueur dans SQLite : la taille indiquée est ignorée.

## À retenir

- `TEXT` stocke des chaînes sans longueur fixée.
- Les comparaisons tiennent compte de la casse.
- Utiliser `UPPER` ou `LOWER` pour comparer sans casse.
