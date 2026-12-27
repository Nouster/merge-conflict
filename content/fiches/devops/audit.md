---
mot: AUDIT
titre: "Audit des dépendances"
niveau: 2
voir_aussi: [ARGOCD, PROVISION, TRIVY]
docs:
  - titre: "npm Docs – Audit des dépendances"
    url: https://docs.npmjs.com/cli/commands/npm-audit
defis:
  - affirmation: "Un audit signale les dépendances aux failles connues."
    reponse: vrai
    explication: "Un **audit** compare les dépendances à une base de failles connues."
    phrase: "Failles connues."
  - affirmation: "Un audit sans alerte prouve qu'il n'y a aucune faille."
    reponse: faux
    explication: "Forcer la correction peut casser le projet."
    phrase: "Zéro alerte ne veut pas dire zéro faille : seules les connues sont vues."
---

## Définition

Un **audit** compare les dépendances à une base de failles connues.

## Analogie

Le rappel de pièces défectueuses d'un garage.

## En pratique

```bash
npm audit --audit-level=high
```

## Pièges courants

- Zéro alerte ne veut pas dire zéro faille : seules les connues sont vues.
- Forcer la correction peut casser le projet.

## À retenir

- Failles connues.
- À lancer en CI.
