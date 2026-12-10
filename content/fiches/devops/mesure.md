---
mot: MESURE
titre: Mesure
niveau: 1
voir_aussi: [CALMS, FEEDBACK, LEAN]
docs:
  - titre: DORA – Software delivery performance metrics
    url: https://dora.dev/guides/dora-metrics-four-keys/
defis:
  - affirmation: "On mesure une équipe au nombre de lignes de code écrites."
    reponse: faux
    explication: "On mesure ce qui compte pour le client : délai, fiabilité."
    phrase: "Mesurer ce qui est facile (lignes de code) plutôt que ce qui compte."
  - affirmation: "Sans mesure, impossible de savoir si l'on progresse."
    reponse: vrai
    explication: "On décide sur des chiffres."
    phrase: "Sans mesure, impossible de savoir si l'on progresse."
---

## Définition

La **mesure** est le M de CALMS : décider sur des **chiffres** plutôt que sur des impressions. Délai de livraison, taux d'échec, temps de réparation montrent si l'équipe progresse.

## Analogie

Une balance pour un régime : sans elle, on ne sait pas si ça marche.

## En pratique

```bash
# combien de mises en prod ce mois-ci ?
git tag --list 'v*' --sort=-creatordate | head -20
```

## Pièges courants

- Mesurer ce qui est facile (lignes de code) plutôt que ce qui compte.
- Transformer une mesure en objectif : on finit par tricher.

## À retenir

- Sans mesure, impossible de savoir si l'on progresse.
- On mesure ce qui compte pour le client : délai, fiabilité.
