---
mot: SOURCE
titre: Source (MERGE)
niveau: 3
voir_aussi: [TARGET, UPDATE, INSERT]
docs:
  - titre: Documentation PostgreSQL – MERGE
    url: https://www.postgresql.org/docs/current/sql-merge.html
defis:
  - affirmation: "MERGE existe dans SQLite comme dans PostgreSQL."
    reponse: faux
    explication: "SQLite n'a pas MERGE ; PostgreSQL le propose depuis la version 15."
    phrase: "MERGE n'existe pas dans SQLite ; MySQL n'a pas MERGE non plus."
  - affirmation: "Dans MERGE, WHEN MATCHED met à jour la cible et WHEN NOT MATCHED insère."
    reponse: vrai
    explication: "La source est comparée à la cible ligne par ligne."
    phrase: "MATCHED = met à jour, NOT MATCHED = insère."
---

## Définition

Dans **`MERGE`**, la **source** est la table ou la requête dont les lignes sont comparées à la **cible**. Selon le résultat de la comparaison, la commande met à jour, insère ou supprime des lignes.

## Analogie

Mettre à jour un carnet d'adresses à partir d'une nouvelle liste : on modifie les contacts connus et on ajoute les nouveaux.

## En pratique

```text
MERGE INTO produit t
USING nouveaux s ON t.id = s.id
WHEN MATCHED THEN UPDATE SET prix = s.prix
WHEN NOT MATCHED THEN INSERT (id, prix) VALUES (s.id, s.prix);
```

## Pièges courants

- Une même ligne cible jointe à plusieurs lignes source : PostgreSQL renvoie une erreur.
- MERGE n'existe pas dans SQLite ; MySQL n'a pas MERGE non plus.

## À retenir

- SOURCE = ce qu'on compare à la cible.
- MATCHED = met à jour, NOT MATCHED = insère.
- Une seule source par cible, ligne à ligne.
