---
mot: BULK
titre: BULK
niveau: 2
voir_aussi: [CSV, LOADDATA, COPY]
docs:
  - titre: Documentation Microsoft – BULK INSERT
    url: https://learn.microsoft.com/en-us/sql/t-sql/statements/bulk-insert-transact-sql
defis:
  - affirmation: "« `BULK INSERT` déclenche toujours les triggers de la table. »"
    reponse: faux
    explication: "Dans SQL Server, il faut l'option FIRE_TRIGGERS pour cela."
    phrase: "`BULK INSERT` ne déclenche pas les triggers sans l'option `FIRE_TRIGGERS`."
  - affirmation: "« Un chargement massif envoie beaucoup de lignes en une seule opération, plutôt qu'une par une. »"
    reponse: vrai
    explication: "C'est l'idée même du mode bulk."
    phrase: "Un chargement massif envoie beaucoup de lignes en une seule opération, plutôt qu'une par une."
---

## Définition

Le **mode bulk** (chargement massif) fait entrer un grand volume de lignes en une seule opération, plutôt qu'une instruction `INSERT` par ligne. Il est beaucoup plus rapide pour importer un fichier.

## Analogie

Vider un camion entier sur le quai d'un coup, plutôt que porter les cartons un par un.

## En pratique

```text
-- SQL Server
BULK INSERT dbo.clients
FROM 'C:\donnees\clients.csv'
WITH (FIRSTROW = 2, FIELDTERMINATOR = ',');
```

## Pièges courants

- `BULK INSERT` ne déclenche pas les triggers sans l'option `FIRE_TRIGGERS`.
- Oublier la ligne d'en-tête du fichier : `FIRSTROW = 2` l'ignore.

## À retenir

- Un chargement massif envoie beaucoup de lignes en une seule opération, plutôt qu'une par une.
- Le mode bulk porte des noms différents : `COPY` (PostgreSQL), `LOAD DATA` (MySQL), `BULK INSERT` (SQL Server).
- Vérifier les données après l'import : le mode bulk ne se comporte pas toujours comme un `INSERT`.
