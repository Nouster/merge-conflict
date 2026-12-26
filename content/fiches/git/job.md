---
mot: "JOB"
titre: "Job"
niveau: 1
voir_aussi: ["STEP", "RUNNER", "WORKFLOW"]
docs:
  - titre: "Documentation GitHub – Job"
    url: https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs
defis:
  - affirmation: "Les jobs d'un workflow partagent le même disque."
    reponse: faux
    explication: "Chaque job a sa machine."
    phrase: "Croire que les jobs partagent leurs fichiers automatiquement."
  - affirmation: "`needs:` ordonne les jobs."
    reponse: vrai
    explication: "Un job contient des étapes."
    phrase: "Un job contient des étapes."
---

## Définition

Un **job** est un **ensemble d'étapes** exécutées sur une même machine.

## Analogie

Un poste de travail dans une chaîne.

## En pratique

```bash
gh run view --log
echo "jobs: build"
```

## Pièges courants

- Croire que les jobs partagent leurs fichiers automatiquement.
- Tout mettre dans un seul job.

## À retenir

- Un job contient des étapes.
- Les jobs tournent en parallèle par défaut.
