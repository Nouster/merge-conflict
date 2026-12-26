---
mot: "RUNNER"
titre: "Runner"
niveau: 1
voir_aussi: ["JOB", "WORKFLOW"]
docs:
  - titre: "Documentation GitHub – Runner"
    url: https://docs.github.com/en/actions/concepts/runners/github-hosted-runners
defis:
  - affirmation: "Un runner est un fichier YAML."
    reponse: faux
    explication: "C'est une machine."
    phrase: "Supposer qu'un runner hébergé garde les fichiers d'une exécution à l'autre."
  - affirmation: "On choisit le système avec `runs-on`."
    reponse: vrai
    explication: "Un runner exécute les jobs."
    phrase: "Un runner exécute les jobs."
---

## Définition

Un **runner** est la **machine qui exécute les jobs** d'un workflow.

## Analogie

L'ouvrier qui réalise les tâches de la liste.

## En pratique

```bash
echo "runs-on: ubuntu-latest"
```

## Pièges courants

- Supposer qu'un runner hébergé garde les fichiers d'une exécution à l'autre.
- Exposer un runner auto-hébergé à des PR inconnues.

## À retenir

- Un runner exécute les jobs.
- Chaque job part d'une machine propre.
