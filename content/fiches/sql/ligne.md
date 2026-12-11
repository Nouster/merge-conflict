---
mot: LIGNE
titre: Ligne
niveau: 1
voir_aussi: [TABLE, COLONNE, CLE, INSERT]
docs:
  - titre: Documentation PostgreSQL – Table Basics
    url: https://www.postgresql.org/docs/current/ddl-basics.html
defis:
  - affirmation: "Sans `ORDER BY`, l'ordre des lignes n'est pas garanti."
    reponse: vrai
    explication: "Même l'ordre d'insertion."
    phrase: "Pas d'ordre sans `ORDER BY`."
  - affirmation: "On identifie une ligne de façon fiable par sa position dans la table."
    reponse: faux
    explication: "On l'identifie par sa clé primaire."
    phrase: "Identifier une ligne par sa position plutôt que par sa clé."
---

## Définition

Une **ligne** (ou enregistrement, *tuple*) décrit **un élément** : un client, une commande, un produit. Elle contient une valeur pour chaque colonne, et sa **clé primaire** la distingue de toutes les autres. Dans une table, l'ordre des lignes n'a pas de sens.

## Analogie

Une fiche cartonnée dans un fichier : une fiche par personne, toujours avec les mêmes rubriques.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris'), (3, 'Grace', 'Lyon');

SELECT * FROM client WHERE id = 1;          -- une seule ligne grâce à la clé
SELECT count(*) AS nombre_de_lignes FROM client;
```

## Pièges courants

- Supposer un ordre des lignes sans `ORDER BY`.
- Avoir deux lignes identiques faute de clé primaire.
- Identifier une ligne par sa position plutôt que par sa clé.

## À retenir

- Une ligne = un élément.
- Identifiée par sa clé primaire.
- Pas d'ordre sans `ORDER BY`.
