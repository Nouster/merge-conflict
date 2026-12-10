---
mot: FREEZE
titre: Code freeze
niveau: 1
voir_aussi: [VENDREDI, DEPLOIEMENT, RELEASE]
docs:
  - titre: Atlassian – What is a code freeze?
    url: https://www.atlassian.com/agile/software-development/code-freeze
defis:
  - affirmation: "Pendant un freeze, même une faille de sécurité attend la fin."
    reponse: faux
    explication: "Une correction urgente peut passer, validée."
    phrase: "Une correction urgente peut passer, avec une validation renforcée."
  - affirmation: "Les sites marchands en font souvent un avant les fêtes."
    reponse: vrai
    explication: "Ils évitent tout risque au moment des ventes."
    phrase: "Les sites marchands en font souvent un avant les fêtes."
---

## Définition

Un **code freeze** (gel) est une période pendant laquelle **on ne livre plus rien** en production, par exemple avant un gros événement commercial. Seules les corrections urgentes passent.

## Analogie

Le gel des transferts au football : pendant la saison, l'effectif ne bouge plus.

## En pratique

```yaml
# un job de déploiement qui attend une validation pendant le gel
deploy:
  environment: production   # relecteurs requis réglés dans GitHub
  runs-on: ubuntu-latest
  steps:
    - run: ./deploy.sh
```

## Pièges courants

- Un gel trop long : les changements s'accumulent et la reprise devient risquée.
- Oublier de prévenir les équipes des dates du gel.

## À retenir

- Les sites marchands en font souvent un avant les fêtes.
- Une correction urgente peut passer, avec une validation renforcée.
