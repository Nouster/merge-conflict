---
mot: WRITE
titre: WRITE
niveau: 1
voir_aussi: [UPDATE, INSERT, DELETE]
docs:
  - titre: Documentation PostgreSQL – UPDATE
    url: https://www.postgresql.org/docs/current/sql-update.html
defis:
  - affirmation: "Un SELECT modifie les données de la table."
    reponse: faux
    explication: "SELECT lit les données ; ce sont INSERT, UPDATE et DELETE qui écrivent."
    phrase: "Un SELECT ne modifie pas les données."
  - affirmation: "INSERT, UPDATE et DELETE sont des écritures."
    reponse: vrai
    explication: "Ils modifient le contenu de la base."
    phrase: "INSERT, UPDATE et DELETE sont des écritures."
---

## Définition

**Écrire** (*write*, en anglais) signifie modifier les données, par opposition à les lire. Les écritures sont `INSERT`, `UPDATE` et `DELETE` ; `SELECT` ne fait que lire.

## Analogie

Lire un livre sans toucher à sa page, par opposition à y écrire une annotation qui reste pour tout le monde.

## En pratique

```sql
CREATE TABLE tache (id INTEGER PRIMARY KEY, titre TEXT, fait INTEGER DEFAULT 0);
INSERT INTO tache (titre) VALUES ('Lire'), ('Coder');

UPDATE tache SET fait = 1 WHERE titre = 'Lire';

SELECT titre, fait FROM tache ORDER BY id;
```

## Pièges courants

- Oublier le `WHERE` d'un `UPDATE` : toutes les lignes sont modifiées.
- Croire qu'une lecture ne peut pas bloquer : une écriture en cours peut retarder d'autres accès.

## À retenir

- Un SELECT ne modifie pas les données.
- INSERT, UPDATE et DELETE sont des écritures.
- Toujours cibler les écritures avec un WHERE.
