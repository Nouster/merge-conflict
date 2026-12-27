---
mot: LINK
titre: LINK (lien de base de données)
niveau: 3
voir_aussi: [CONNECTION, DATABASE, ORACLE]
docs:
  - titre: Documentation Oracle Database
    url: https://docs.oracle.com/en/database/oracle/oracle-database/
defis:
  - affirmation: "Un database link copie les données de la base distante dans la base locale."
    reponse: faux
    explication: "Il ne copie rien : chaque requête part vers la base distante."
    phrase: "Il ne copie pas les données : chaque requête part vers la base distante."
  - affirmation: "Une jointure entre deux bases passe par le réseau."
    reponse: vrai
    explication: "Elle est donc souvent bien plus lente qu'une jointure locale."
    phrase: "Une jointure entre deux bases passe par le réseau : elle est souvent bien plus lente qu'en local."
---

## Définition

Un **database link** (lien de base) permet à une base Oracle d'interroger une base distante avec la syntaxe `table@lien`, comme si ses tables étaient locales. Il ne copie pas les données : chaque requête part vers la base distante.

## Analogie

Un raccourci vers le dossier d'un collègue sur le réseau : on l'ouvre depuis son poste, mais le dossier reste chez lui. Une coupure réseau casse le raccourci.

## En pratique

```text
-- Oracle : lien vers la base distante « ventes_dist »
CREATE DATABASE LINK ventes
  CONNECT TO appli IDENTIFIED BY motdepasse
  USING 'ventes_dist';

SELECT * FROM commande@ventes WHERE statut = 'OUVERTE';
```

## Pièges courants

- Le lien contient un compte : qui peut utiliser le lien utilise ses droits, d'où l'intérêt de comptes dédiés et limités.
- Une jointure entre deux bases passe par le réseau : elle est souvent bien plus lente qu'en local.

## À retenir

- `table@lien` interroge la base distante.
- Un lien a un compte : le limiter au strict nécessaire.
- PostgreSQL ne propose pas `CREATE DATABASE LINK` : on passe par les extensions `dblink` ou `postgres_fdw`.
