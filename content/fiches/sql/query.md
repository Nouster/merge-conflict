---
mot: QUERY
titre: QUERY
niveau: 1
voir_aussi: [SQL, INJECTION, PREPAREE]
docs:
  - titre: Documentation SQLite – Référence du langage SQL
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "Une requête `DELETE` sans `WHERE` ne supprime que la première ligne."
    reponse: faux
    explication: "Sans WHERE, DELETE touche toutes les lignes de la table."
    phrase: "Oublier le `WHERE` sur `UPDATE` ou `DELETE` : toutes les lignes sont modifiées."
  - affirmation: "Assembler une requête en collant une saisie utilisateur ouvre la porte à l'injection SQL."
    reponse: vrai
    explication: "La saisie peut ajouter du SQL ; il faut des requêtes paramétrées."
    phrase: "Coller une saisie dans le texte d'une requête : c'est une faille d'injection. Utiliser des paramètres."
---

## Définition

Une **query** (requête) est une instruction SQL adressée à la base. `SELECT` lit les données ; `INSERT`, `UPDATE` et `DELETE` les modifient.

## Analogie

Une demande au guichet : « donnez-moi les livres sortis en 1984 ». Le guichetier ne fait que ce qui est demandé, mais il exécute exactement ce qu'on dit.

## En pratique

```sql
CREATE TABLE livre (titre TEXT, annee INTEGER);
INSERT INTO livre VALUES ('Dune', 1965), ('Neuromancien', 1984);

SELECT titre FROM livre WHERE annee > 1980;  -- Neuromancien
```

## Pièges courants

- Oublier le `WHERE` sur `UPDATE` ou `DELETE` : toutes les lignes sont modifiées.
- Coller une saisie dans le texte d'une requête : c'est une faille d'injection. Utiliser des paramètres.

## À retenir

- `SELECT` lit, les autres modifient.
- Toujours vérifier le `WHERE` avant un `UPDATE` ou un `DELETE`.
- Passer les valeurs en paramètres.
