---
mot: ATHENA
titre: Athena
niveau: 2
voir_aussi: [BUCKET, CLOUDTRAIL]
docs:
  - titre: AWS – Qu'est-ce qu'Athena ?
    url: https://docs.aws.amazon.com/athena/latest/ug/what-is.html
defis:
  - affirmation: "Il faut démarrer un serveur avant d'utiliser Athena."
    reponse: faux
    explication: "Le service est sans serveur."
    phrase: "Le prendre pour une base de données qui stocke : les fichiers restent dans S3."
  - affirmation: "Athena lit des fichiers dans S3."
    reponse: vrai
    explication: "Les données y restent."
    phrase: "SQL sur S3, sans serveur."
---

## Définition

**Athena** permet d'**interroger en SQL des fichiers stockés dans S3**, sans serveur à gérer ni base à charger.

## Analogie

Un documentaliste qui fouille les cartons d'archives sur place, sans les reclasser d'abord.

## En pratique

```sql
CREATE TABLE cloudtrail_logs (eventname TEXT);   -- dans Athena : table externe sur S3
SELECT eventname, COUNT(*)
FROM cloudtrail_logs
GROUP BY eventname;
```

## Pièges courants

- Le prendre pour une base de données qui stocke : les fichiers restent dans S3.
- Lire tout le seau à chaque requête : la facture suit les données lues.

## À retenir

- SQL sur S3, sans serveur.
- Partitionner réduit le coût.
