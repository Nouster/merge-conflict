---
mot: INFRACOST
titre: Infracost
niveau: 3
voir_aussi: [FINOPS, FACTURE, PLAN]
docs:
  - titre: Documentation d'Infracost
    url: https://www.infracost.io/docs/
defis:
  - affirmation: "Infracost lit la facture du mois passé."
    reponse: faux
    explication: "Il estime le coût d'un changement à venir."
    phrase: "Ignorer les ressources facturées à l'usage, que l'estimation ne voit pas."
  - affirmation: "Infracost peut commenter le surcoût dans la pull request."
    reponse: vrai
    explication: "Avant de fusionner."
    phrase: "Il commente le surcoût dans la pull request."
---

## Définition

**Infracost** estime le **coût mensuel** d'un code Terraform et la **différence** qu'apporte un changement. En CI, il commente la pull request : « +412 $ par mois ». Le prix devient visible avant de fusionner.

## Analogie

L'étiquette de prix posée sur l'article avant de passer en caisse.

## En pratique

```bash
infracost breakdown --path .
infracost diff --path plan.json --format json --out-file cout.json
```

## Pièges courants

- Ignorer les ressources facturées à l'usage, que l'estimation ne voit pas.
- Afficher le coût sans seuil d'alerte : personne ne regarde.

## À retenir

- Infracost estime le coût avant le déploiement.
- Il commente le surcoût dans la pull request.
