---
mot: TEKTON
titre: Tekton
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Tekton
  url: https://tekton.dev/docs/
defis:
- affirmation: Dans Tekton, une TaskRun déclenche l'exécution d'une Task.
  reponse: vrai
  explication: Définir puis lancer sont deux ressources.
  phrase: Définir puis lancer sont deux ressources
- affirmation: Dans Tekton, créer une Task suffit à l'exécuter.
  reponse: faux
  explication: Il faut une TaskRun ou une PipelineRun.
  phrase: 'Croire qu''une Task s''exécute seule : il faut une TaskRun ou une PipelineRun.'
---

## Définition

Tekton est un **cadre de CI/CD qui tourne dans Kubernetes**. Tâches et pipelines y sont des ressources versionnables comme le reste.

## Analogie

Des briques de montage qu'on assemble, plutôt qu'une machine toute faite.

## En pratique

```yaml
apiVersion: tekton.dev/v1
kind: Task
metadata:
  name: test
spec:
  steps:   # un conteneur par étape
    - image: node:20
      script: node --version
```

## Pièges courants

- Croire qu'une Task s'exécute seule : il faut une TaskRun ou une PipelineRun.
- Compter sur des fichiers entre tâches : il faut déclarer un workspace partagé.

## À retenir

- Définir puis lancer sont deux ressources
- Un workspace partage les fichiers
