---
mot: DEPLOIEMENT
titre: Déploiement
niveau: 1
voir_aussi: [PIPELINE, ENVIRONNEMENT, ROLLBACK, CANARY]
docs:
  - titre: Martin Fowler – Continuous Delivery
    url: https://martinfowler.com/bliki/ContinuousDelivery.html
defis:
  - affirmation: "Un gros lot de changements le vendredi soir est un bon moment pour déployer."
    reponse: faux
    explication: "Petits changements, souvent."
    phrase: "Déployer le vendredi soir un gros lot de changements."
  - affirmation: "Un déploiement doit toujours prévoir un chemin de retour."
    reponse: vrai
    explication: "Pour revenir vite en cas de problème."
    phrase: "Toujours un chemin de retour."
---

## Définition

Le **déploiement** met une nouvelle version en service dans un environnement. Automatisé, il devient un non-événement : on déploie souvent, par **petits changements**, et on sait **revenir en arrière** vite. Des stratégies comme le déploiement progressif (canary) ou bleu/vert limitent les risques.

## Analogie

Changer les pneus d'une voiture de course au stand : une procédure répétée cent fois, rapide et sans improvisation.

## En pratique

```yaml
deploy:
  needs: build
  if: github.ref == 'refs/heads/main'
  runs-on: ubuntu-latest
  environment: production
  steps:
    - uses: actions/download-artifact@v4
      with:
        name: app
    - run: ./scripts/deployer.sh app.jar
```

## Pièges courants

- Déployer le vendredi soir un gros lot de changements.
- Un déploiement manuel avec une liste d'étapes dans un document.
- Ne pas prévoir le retour en arrière.

## À retenir

- Petits changements, souvent.
- Automatisé et répétable.
- Toujours un chemin de retour.
