---
mot: DRIFT
titre: Drift
niveau: 1
voir_aussi: []
docs:
- titre: developer.hashicorp.com
  url: https://developer.hashicorp.com/terraform/tutorials/state/resource-drift
defis:
- affirmation: Le réel diverge du code.
  reponse: vrai
  explication: La dérive est l'écart entre l'infrastructure réelle et sa description.
  phrase: Le réel diverge du code.
- affirmation: 'Bonne idée : corriger à la main en production sans reporter le changement.'
  reponse: faux
  explication: Le prochain déploiement l'écrase.
  phrase: 'Corriger à la main en production sans reporter le changement : le prochain déploiement l''écrase.'
---

## Définition

La **dérive** est l'écart entre l'infrastructure réelle et sa description. Elle naît des retouches faites à la main.

## Analogie

Un plan d'appartement qu'on n'a pas mis à jour après des travaux.

## En pratique

```hcl
# terraform plan signale l'écart avec la réalité
```

## Pièges courants

- Corriger à la main en production sans reporter le changement : le prochain déploiement l'écrase.
- Croire que le dépôt dit toujours vrai : seule une comparaison le prouve.

## À retenir

- Le réel diverge du code.
- Un plan régulier la détecte.
