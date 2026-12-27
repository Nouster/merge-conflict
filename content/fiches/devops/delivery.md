---
mot: DELIVERY
titre: "Livraison continue"
niveau: 2
voir_aussi: [TOIL, CALMS, LEAN]
docs:
  - titre: "continuousdelivery.com – Livraison continue"
    url: https://continuousdelivery.com/
defis:
  - affirmation: "En livraison continue, un humain peut décider du moment."
    reponse: vrai
    explication: "Un humain décide du moment."
    phrase: "Toujours prêt."
  - affirmation: "La livraison continue déploie toujours sans validation."
    reponse: faux
    explication: "Sans tests fiables, « prêt » ne veut rien dire."
    phrase: "Ce n'est pas le déploiement continu : celui-ci part sans validation."
---

## Définition

La **livraison continue** garde le code toujours prêt à partir en production. Un humain décide du moment.

## Analogie

Le colis prêt au quai, qui attend le feu vert.

## En pratique

```yaml
deploy:
  environment: production   # attend une approbation
  runs-on: ubuntu-latest
  steps:
    - run: ./deploy.sh
```

## Pièges courants

- Ce n'est pas le déploiement continu : celui-ci part sans validation.
- Sans tests fiables, « prêt » ne veut rien dire.

## À retenir

- Toujours prêt.
- Décision humaine.
