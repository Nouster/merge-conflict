---
mot: UPDATE
titre: UPDATE
niveau: 1
voir_aussi: [WHERE, INSERT, DELETE]
docs:
  - titre: Documentation PostgreSQL – UPDATE
    url: https://www.postgresql.org/docs/current/sql-update.html
defis:
  - affirmation: "Un `UPDATE` sans `WHERE` ne modifie que la première ligne."
    reponse: faux
    explication: "Il modifie toute la table."
    phrase: "Oublier le `WHERE` : toute la table est modifiée."
  - affirmation: "On teste le `WHERE` d'un `UPDATE` avec un `SELECT` d'abord."
    reponse: vrai
    explication: "On voit quelles lignes seront touchées."
    phrase: "Tester le `WHERE` avec un `SELECT` d'abord."
---

## Définition

**`UPDATE`** modifie des lignes existantes : `SET` indique les nouvelles valeurs, `WHERE` choisit les lignes concernées. **Sans `WHERE`, toutes les lignes sont modifiées.** On peut calculer la nouvelle valeur à partir de l'ancienne (`prix = prix * 1.1`).

## Analogie

Corriger des fiches au correcteur blanc : on choisit d'abord lesquelles, sinon on efface la même case sur toutes les fiches du classeur.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris'), (3, 'Grace', 'Lyon');

UPDATE client SET ville = 'Marseille' WHERE id = 2;
UPDATE client SET nom = upper(nom) WHERE ville = 'Lyon';
SELECT * FROM client;
```

## Pièges courants

- Oublier le `WHERE` : toute la table est modifiée.
- Ne pas tester le `WHERE` avec un `SELECT` avant.
- Mettre à jour une valeur calculée qu'on pourrait recalculer à la lecture.

## À retenir

- `UPDATE table SET … WHERE …`.
- Tester le `WHERE` avec un `SELECT` d'abord.
- Dans une transaction pour pouvoir annuler.
