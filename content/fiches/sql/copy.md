---
mot: COPY
titre: COPY
niveau: 1
voir_aussi: [IMPORT, EXPORT, CSV]
docs:
  - titre: Documentation PostgreSQL – COPY
    url: https://www.postgresql.org/docs/current/sql-copy.html
defis:
  - affirmation: "COPY fonctionne à l'identique dans SQLite."
    reponse: faux
    explication: "COPY est une commande PostgreSQL ; SQLite n'a pas cette syntaxe."
    phrase: "COPY n'existe pas dans SQLite : c'est une commande PostgreSQL."
  - affirmation: "La commande \\copy de psql lit le fichier sur la machine du client."
    reponse: vrai
    explication: "COPY côté serveur lit le fichier sur le serveur ; \\copy passe par le client."
    phrase: "Avec psql, la copie de fichier passe par le poste client."
---

## Définition

**`COPY`** est une commande PostgreSQL qui charge un fichier dans une table, ou exporte une table vers un fichier, en une seule opération. C'est beaucoup plus rapide qu'un `INSERT` par ligne.

## Analogie

Un camion qui décharge tout un entrepôt d'un coup, plutôt qu'un employé qui porte les cartons un à un.

## En pratique

```text
COPY client (id, nom) FROM '/tmp/clients.csv' WITH (FORMAT csv, HEADER true);
```

## Pièges courants

- Croire que `COPY` existe dans toutes les bases : SQLite utilise d'autres outils, comme `.import` dans son shell.
- Oublier que `COPY` lit le fichier sur le serveur, pas sur votre poste : pour votre poste, `\copy` dans psql.

## À retenir

- COPY n'existe pas dans SQLite : c'est une commande PostgreSQL.
- Avec psql, la copie de fichier passe par le poste client.
- COPY côté serveur lit le fichier sur le serveur.
