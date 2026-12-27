---
mot: "FREEZE"
titre: "Gel des livraisons"
niveau: 3
voir_aussi: [TIMEOUT, BYPASS]
docs:
  - titre: "Documentation GitLab – Gel des livraisons"
    url: https://docs.gitlab.com/user/project/releases/
defis:
  - affirmation: "Un freeze empêche de valider en local."
    reponse: faux
    explication: "Il vise les livraisons."
    phrase: "Geler sans voie d'urgence pour un correctif."
  - affirmation: "`$CI_DEPLOY_FREEZE` le signale."
    reponse: vrai
    explication: "Les déploiements sont suspendus."
    phrase: "Les déploiements sont suspendus."
---

## Définition

Un **freeze** **suspend les livraisons** pendant une période à risque.

## Analogie

La trêve avant les fêtes.

## En pratique

```bash
glab api projects/1/freeze_periods
```

## Pièges courants

- Geler sans voie d'urgence pour un correctif.
- Fusionner tout d'un coup à la fin du gel.

## À retenir

- Les déploiements sont suspendus.
- La CI peut le détecter.
