---
mot: LIVRAISON
titre: Livraison continue
niveau: 2
voir_aussi: [INTEGRATION, DEPLOIEMENT, ARTEFACT, PIPELINE]
docs:
  - titre: Martin Fowler – Continuous Delivery
    url: https://martinfowler.com/bliki/ContinuousDelivery.html
defis:
  - affirmation: "Livraison continue et déploiement continu, c'est la même chose."
    reponse: faux
    explication: "Livrable n'est pas forcément parti tout seul en production."
    phrase: "Confondre livraison continue (prêt à partir) et déploiement continu (part tout seul)."
  - affirmation: "En livraison continue, chaque changement validé est livrable."
    reponse: vrai
    explication: "La mise en production tient en un clic."
    phrase: "Chaque changement validé est livrable."
---

## Définition

La **livraison continue** (*continuous delivery*, le **CD**) garantit que chaque changement validé par la pipeline est **prêt à partir en production** à tout moment : il ne reste qu'à appuyer sur un bouton. Dans le **déploiement continu**, l'autre sens de CD, il part même automatiquement. Cela suppose des tests solides et des déploiements sans risque.

## Analogie

Une boulangerie où le pain est toujours prêt à être vendu : la fournée sort au fil de la journée, pas une fois par semaine.

## En pratique

```yaml
on:
  push:
    branches: [main]
jobs:
  livrer:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: mvn -B verify
      - run: docker build -t ghcr.io/equipe/app:${{ github.sha }} .
      - run: docker push ghcr.io/equipe/app:${{ github.sha }}
  production:
    needs: livrer
    runs-on: ubuntu-latest
    environment: production        # livraison continue : approbation manuelle
    steps:
      - run: ./deployer.sh ${{ github.sha }}
```

## Pièges courants

- Accumuler les changements pour une grosse mise en production mensuelle.
- Des étapes manuelles cachées entre la pipeline et la production.
- Confondre livraison continue (prêt à partir) et déploiement continu (part tout seul).

## À retenir

- Chaque changement validé est livrable.
- La mise en production = un clic (ou automatique).
- Petits lots, souvent.
