---
mot: "STAGE"
titre: "Stage GitLab"
niveau: 1
voir_aussi: ["PIPELINE", "JOB"]
docs:
  - titre: "Documentation Git – Stage GitLab"
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "Les stages tournent tous en même temps."
    reponse: faux
    explication: "Ils se suivent."
    phrase: "Croire que les jobs d'un même stage s'exécutent à la suite."
  - affirmation: "Un échec bloque les stages suivants."
    reponse: vrai
    explication: "Les stages s'enchaînent dans l'ordre."
    phrase: "Les stages s'enchaînent dans l'ordre."
---

## Définition

Un **stage** est une **phase d'un pipeline** ; ses jobs tournent en parallèle avant de passer à la suivante.

## Analogie

Les manches d'une compétition.

## En pratique

```bash
echo "stages: [build, test, deploy]"
glab ci view
```

## Pièges courants

- Croire que les jobs d'un même stage s'exécutent à la suite.
- Déployer avant les tests.

## À retenir

- Les stages s'enchaînent dans l'ordre.
- Les jobs d'un stage sont parallèles.
