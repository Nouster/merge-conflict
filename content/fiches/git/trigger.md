---
mot: "TRIGGER"
titre: "Déclencheur"
niveau: 1
voir_aussi: ["EVENT", "WORKFLOW"]
docs:
  - titre: "Documentation GitHub – Déclencheur"
    url: https://docs.github.com/en/actions/get-started/understand-github-actions
defis:
  - affirmation: "Un workflow se lance sans déclencheur."
    reponse: faux
    explication: "Il en faut un."
    phrase: "Lancer des déploiements sur chaque push sans garde-fou."
  - affirmation: "`workflow_dispatch` permet le lancement manuel."
    reponse: vrai
    explication: "`on:` définit le déclencheur."
    phrase: "`on:` définit le déclencheur."
---

## Définition

Un **trigger** est **ce qui lance automatiquement** un workflow, défini sous `on:`.

## Analogie

Le détecteur qui allume la lumière.

## En pratique

```bash
echo "on: workflow_dispatch"
gh workflow run tests.yml
```

## Pièges courants

- Lancer des déploiements sur chaque push sans garde-fou.
- Oublier de limiter les branches.

## À retenir

- `on:` définit le déclencheur.
- On peut filtrer par branche.
