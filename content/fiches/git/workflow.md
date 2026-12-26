---
mot: "WORKFLOW"
titre: "Workflow GitHub Actions"
niveau: 1
voir_aussi: ["JOB", "EVENT", "RUNNER"]
docs:
  - titre: "Documentation GitHub – Workflow GitHub Actions"
    url: https://docs.github.com/en/actions/get-started/understand-github-actions
defis:
  - affirmation: "Un workflow s'écrit en Java."
    reponse: faux
    explication: "Il s'écrit en YAML."
    phrase: "Ignorer un workflow en échec."
  - affirmation: "`gh run list` montre ses exécutions."
    reponse: vrai
    explication: "Un workflow contient des jobs."
    phrase: "Un workflow contient des jobs."
---

## Définition

Un **workflow** est une **automatisation décrite en YAML** dans `.github/workflows`.

## Analogie

La consigne écrite que l'atelier suit à chaque livraison.

## En pratique

```bash
gh workflow list
gh run watch
```

## Pièges courants

- Ignorer un workflow en échec.
- Écrire un secret en clair dans le fichier.

## À retenir

- Un workflow contient des jobs.
- Un événement le déclenche.
