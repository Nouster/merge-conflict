---
mot: TABLE
titre: Table
niveau: 1
voir_aussi: [COLONNE, LIGNE, CLE, RELATIONNEL]
docs:
  - titre: Documentation PostgreSQL – CREATE TABLE
    url: https://www.postgresql.org/docs/current/sql-createtable.html
defis:
  - affirmation: "Des nombres stockés en texte se trient mal."
    reponse: vrai
    explication: "« 10 » passe avant « 9 »."
    phrase: "Choisir un type texte pour des nombres ou des dates : tris et calculs faux."
  - affirmation: "Une table peut se passer de clé primaire sans conséquence."
    reponse: faux
    explication: "Toujours une clé primaire."
    phrase: "Toujours une clé primaire."
---

## Définition

Une **table** range des données sous forme de **lignes** et de **colonnes**. Chaque colonne a un nom et un **type** (`INTEGER`, `TEXT`, `DATE`…) ; chaque ligne est un enregistrement. On la crée avec `CREATE TABLE`, en déclarant aussi ses contraintes (clé primaire, `NOT NULL`…).

## Analogie

Un tableau de tableur bien tenu : chaque colonne a un titre et un seul type de contenu, chaque ligne décrit une seule chose.

## En pratique

```sql
CREATE TABLE livre (
    id      INTEGER PRIMARY KEY,
    titre   TEXT    NOT NULL,
    annee   INTEGER,
    prix    REAL    CHECK (prix >= 0)
);
INSERT INTO livre (id, titre, annee, prix) VALUES (1, 'Clean Code', 2008, 34.90);
SELECT * FROM livre;
```

## Pièges courants

- Stocker plusieurs informations dans une seule colonne (« Lyon, 69000 »).
- Oublier la clé primaire.
- Choisir un type texte pour des nombres ou des dates : tris et calculs faux.

## À retenir

- Lignes × colonnes typées.
- Toujours une clé primaire.
- Une colonne = une seule information.
