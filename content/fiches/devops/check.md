---
mot: CHECK
titre: "Check"
niveau: 1
voir_aussi: [MERGE, REPORT, SUCCESS]
docs:
  - titre: "GitHub Docs – Check"
    url: https://docs.github.com/en/pull-requests
defis:
  - affirmation: "Une règle de branche peut exiger un check vert."
    reponse: vrai
    explication: "La pull request l'affiche en vert ou en rouge."
    phrase: "Contrôle visible sur la PR."
  - affirmation: "Un check rouge bloque toujours la fusion, sans réglage."
    reponse: faux
    explication: "Un check ignoré par habitude ne protège plus."
    phrase: "Un check rouge ne bloque pas la fusion tant qu'aucune règle ne l'exige."
---

## Définition

Un **check** est le résultat d'un contrôle attaché à un commit. La pull request l'affiche en vert ou en rouge.

## Analogie

Le voyant du contrôle technique.

## En pratique

```yaml
jobs:
  lint:                 # apparaît comme check
    runs-on: ubuntu-latest
    steps:
      - run: npm run lint
```

## Pièges courants

- Un check rouge ne bloque pas la fusion tant qu'aucune règle ne l'exige.
- Un check ignoré par habitude ne protège plus.

## À retenir

- Contrôle visible sur la PR.
- Une règle peut l'imposer.
