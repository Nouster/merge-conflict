---
mot: DISTINCT
titre: DISTINCT
niveau: 1
voir_aussi: [SELECT, COUNT, LIGNE]
docs:
  - titre: Documentation PostgreSQL – SELECT DISTINCT
    url: https://www.postgresql.org/docs/current/sql-select.html#SQL-DISTINCT
defis:
  - affirmation: "`DISTINCT` porte seulement sur la première colonne sélectionnée."
    reponse: faux
    explication: "Il porte sur toute la ligne sélectionnée."
    phrase: "Croire qu'il porte sur la première colonne : il porte sur toute la ligne sélectionnée."
  - affirmation: "Ajouter `DISTINCT` pour masquer des doublons peut cacher une jointure mal écrite."
    reponse: vrai
    explication: "Mieux vaut corriger la jointure."
    phrase: "S'en servir pour masquer des doublons causés par une jointure mal écrite."
---

## Définition

**`DISTINCT`** retire les **lignes en double** d'un résultat : chaque combinaison de valeurs n'apparaît qu'une fois.

## Analogie

Faire la liste des pays visités à partir de ses billets d'avion : chaque pays n'y figure qu'une fois, même visité trois fois.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris'), (3, 'Grace', 'Lyon');

SELECT DISTINCT ville FROM client;   -- Lyon, Paris
```

## Pièges courants

- Croire qu'il porte sur la première colonne : il porte sur toute la ligne sélectionnée.
- S'en servir pour masquer des doublons causés par une jointure mal écrite.

## À retenir

- Retire les lignes en double du résultat.
- Porte sur toutes les colonnes sélectionnées.
