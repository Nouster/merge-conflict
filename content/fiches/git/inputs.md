---
mot: "INPUTS"
titre: "Entrées d'un workflow"
niveau: 3
voir_aussi: [WITH, NEEDS]
docs:
  - titre: "Documentation GitHub – Entrées d'un workflow"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
defis:
  - affirmation: "Les entrées d'un workflow sont secrètes."
    reponse: faux
    explication: "Elles apparaissent dans les logs."
    phrase: "Injecter une entrée dans un script sans la protéger."
  - affirmation: "`workflow_call` en déclare aussi."
    reponse: vrai
    explication: "Elles sont typées."
    phrase: "Elles sont typées."
---

## Définition

Les **inputs** sont les **paramètres** d'un workflow ou d'une action.

## Analogie

Les champs d'un formulaire de lancement.

## En pratique

```bash
gh workflow run deploy.yml -f env=prod
```

## Pièges courants

- Injecter une entrée dans un script sans la protéger.
- Oublier une valeur par défaut.

## À retenir

- Elles sont typées.
- `inputs.nom` les lit.
