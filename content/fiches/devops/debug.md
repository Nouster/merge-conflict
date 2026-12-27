---
mot: DEBUG
titre: "Débogage"
niveau: 1
voir_aussi: [SCRIPT, TASK, BASH]
docs:
  - titre: "GitHub Docs – Débogage"
    url: https://docs.github.com/en/actions/how-tos/monitor-workflows/enable-debug-logging
defis:
  - affirmation: "Reproduire un bug aide à en trouver la cause."
    reponse: vrai
    explication: "Les logs et un cas reproductible aident."
    phrase: "Chercher la cause."
  - affirmation: "Corriger le symptôme suffit à régler un bug."
    reponse: faux
    explication: "Laisser le niveau debug en prod noie les logs."
    phrase: "Corriger le symptôme ne suffit pas : la cause reviendra."
---

## Définition

**Déboguer**, c'est trouver puis corriger la cause d'un défaut. Les logs et un cas reproductible aident.

## Analogie

L'enquête d'un détective à partir d'indices.

## En pratique

```yaml
env:
  ACTIONS_STEP_DEBUG: "true"   # souvent mis en secret
```

## Pièges courants

- Corriger le symptôme ne suffit pas : la cause reviendra.
- Laisser le niveau debug en prod noie les logs.

## À retenir

- Chercher la cause.
- Reproduire d'abord.
