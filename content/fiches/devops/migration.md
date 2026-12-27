---
mot: MIGRATION
titre: "Migration de base"
niveau: 2
voir_aussi: [PAGES, REMOTE, STAGING]
docs:
  - titre: "documentation.red-gate.com – Migration de base"
    url: https://documentation.red-gate.com/flyway
defis:
  - affirmation: "Les migrations sont versionnées."
    reponse: vrai
    explication: "Une **migration** fait évoluer le schéma d'une base par étapes versionnées."
    phrase: "Schéma versionné."
  - affirmation: "Une colonne se supprime sans risque pendant un déploiement."
    reponse: faux
    explication: "Supprimer une colonne encore lue casse l'ancienne version."
    phrase: "Modifier à la main en production n'est pas une migration : rien ne la rejoue."
---

## Définition

Une **migration** fait évoluer le schéma d'une base par étapes versionnées.

## Analogie

Des travaux planifiés étage par étage.

## En pratique

```sql
CREATE TABLE orders (id INTEGER PRIMARY KEY);
ALTER TABLE orders ADD COLUMN paid_at TEXT;
```

## Pièges courants

- Modifier à la main en production n'est pas une migration : rien ne la rejoue.
- Supprimer une colonne encore lue casse l'ancienne version.

## À retenir

- Schéma versionné.
- Compatible si possible.
