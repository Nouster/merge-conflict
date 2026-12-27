---
mot: TASK
titre: "Tâche Gradle"
niveau: 1
voir_aussi: [LINT, PUSH, STAGE]
docs:
  - titre: "docs.gradle.org – Tâche Gradle"
    url: https://docs.gradle.org/current/userguide/more_about_tasks.html
defis:
  - affirmation: "Gradle saute les tâches à jour."
    reponse: vrai
    explication: "Elle déclare ses entrées, sorties et dépendances."
    phrase: "Unité du build."
  - affirmation: "Gradle refait toutes les tâches à chaque build."
    reponse: faux
    explication: "Une tâche sans entrées déclarées refait tout."
    phrase: "Gradle n'exécute pas tout à chaque fois : les tâches à jour sont sautées."
---

## Définition

Une **tâche** est une unité de travail de Gradle. Elle déclare ses entrées, sorties et dépendances.

## Analogie

Un poste d'atelier avec ses pièces.

## En pratique

```bash
./gradlew tasks
./gradlew test
```

## Pièges courants

- Gradle n'exécute pas tout à chaque fois : les tâches à jour sont sautées.
- Une tâche sans entrées déclarées refait tout.

## À retenir

- Unité du build.
- Liée par des dépendances.
