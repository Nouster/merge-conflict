---
mot: DURATION
titre: "Durée d'une pipeline"
niveau: 2
voir_aussi: [GITHUB, MANUAL, RELEASE]
docs:
  - titre: "GitHub Docs – Durée d'une pipeline"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching
defis:
  - affirmation: "Une CI rapide permet de corriger plus vite."
    reponse: vrai
    explication: "Plus elle est courte, plus on corrige vite."
    phrase: "Temps jusqu'au résultat."
  - affirmation: "Ajouter des runners accélère une étape unique."
    reponse: faux
    explication: "Une CI lente pousse à grouper les changements."
    phrase: "Ajouter des runners ne raccourcit pas une étape unique et lente."
---

## Définition

La **durée** d'une pipeline est le temps entre le push et le résultat. Plus elle est courte, plus on corrige vite.

## Analogie

Le temps d'attente au guichet.

## En pratique

```bash
gh run view --json startedAt,updatedAt
```

## Pièges courants

- Ajouter des runners ne raccourcit pas une étape unique et lente.
- Une CI lente pousse à grouper les changements.

## À retenir

- Temps jusqu'au résultat.
- À surveiller.
