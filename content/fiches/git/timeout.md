---
mot: "TIMEOUT"
titre: "Délai maximal"
niveau: 3
voir_aussi: [CACHE, FREEZE]
docs:
  - titre: "Documentation GitHub – Délai maximal"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
defis:
  - affirmation: "Sans réglage, un job peut tourner sans aucune limite."
    reponse: faux
    explication: "Une limite par défaut existe."
    phrase: "Laisser le délai par défaut sur un job qui peut boucler."
  - affirmation: "Un échec par délai se diagnostique."
    reponse: vrai
    explication: "Un délai explicite économise des minutes."
    phrase: "Un délai explicite économise des minutes."
---

## Définition

Un **timeout** **coupe une tâche** qui dépasse sa durée permise.

## Analogie

Le minuteur de cuisine.

## En pratique

```bash
grep -r "timeout-minutes" .github/workflows
```

## Pièges courants

- Laisser le délai par défaut sur un job qui peut boucler.
- Fixer un délai trop juste.

## À retenir

- Un délai explicite économise des minutes.
- Il se règle par job ou par étape.
