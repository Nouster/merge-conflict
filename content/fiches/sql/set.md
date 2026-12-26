---
mot: SET
titre: SET
niveau: 1
voir_aussi: [UPDATE, WHERE, ALTER]
docs:
  - titre: Documentation SQLite – UPDATE
    url: https://www.sqlite.org/lang_update.html
defis:
  - affirmation: "`SET` ajoute la nouvelle valeur à côté de l'ancienne."
    reponse: faux
    explication: "`SET` remplace la valeur de la colonne par la nouvelle."
    phrase: "La valeur est remplacée, jamais cumulée."
  - affirmation: "Un `UPDATE` sans `WHERE` modifie toutes les lignes de la table."
    reponse: vrai
    explication: "Sans filtre, la modification s'applique à chaque ligne."
    phrase: "Toujours vérifier le `WHERE` avant d'exécuter."
---

## Définition

**`SET`** est le mot-clé d'un `UPDATE` qui donne les nouvelles valeurs des colonnes. La clause `WHERE` choisit les lignes concernées.

## Analogie

C'est remplacer l'adresse sur une fiche : l'ancienne disparaît, la nouvelle la remplace, et seule la fiche visée est touchée.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris');

UPDATE client
SET ville = 'Marseille'
WHERE id = 2;

SELECT nom, ville FROM client;
```

## Pièges courants

- Oublier le `WHERE` : toutes les lignes reçoivent la nouvelle valeur.
- Croire que `SET` ajoute une valeur à l'ancienne : il la remplace.

## À retenir

- `SET` donne les nouvelles valeurs dans un `UPDATE`.
- Toujours vérifier le `WHERE` avant d'exécuter.
- La valeur est remplacée, jamais cumulée.
