---
mot: GRAPH
titre: "Graphe de tâches et de dépendances"
niveau: 3
voir_aussi: [GRADLE, BUILD, TASK, PIPELINE]
docs:
  - titre: "Gradle – Build Lifecycle"
    url: https://docs.gradle.org/current/userguide/build_lifecycle.html
defis:
  - affirmation: "Un cycle entre deux tâches fait échouer le build."
    reponse: vrai
    explication: "Aucun ordre ne serait possible."
    phrase: "Créer un cycle entre deux tâches, ce qui fait échouer le build."
  - affirmation: "Gradle suit toujours l'ordre d'écriture des tâches."
    reponse: faux
    explication: "Seules les dépendances comptent."
    phrase: "Compter sur l'ordre d'écriture des tâches au lieu de déclarer la dépendance."
---

## Définition

Un graphe relie des éléments par des dépendances ; Gradle construit un **graphe orienté sans cycle des tâches**. Il en déduit l'ordre d'exécution, tests compris.

## Analogie

Une recette où la sauce doit être prête avant le gratin : les flèches disent quoi faire avant quoi.

## En pratique

```bash
# affiche les tâches prévues sans les exécuter
./gradlew check --dry-run

# pourquoi cette dépendance de test est là
./gradlew dependencyInsight --dependency junit-jupiter \
  --configuration testRuntimeClasspath
```

## Pièges courants

- Créer un cycle entre deux tâches, ce qui fait échouer le build.
- Compter sur l'ordre d'écriture des tâches au lieu de déclarer la dépendance.

## À retenir

- Les dépendances fixent l'ordre.
- Un graphe de tâches ne contient aucun cycle.
