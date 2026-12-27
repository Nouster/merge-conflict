---
mot: TASK
titre: "Task (tâche Gradle)"
niveau: 1
voir_aussi: [GRADLE, RUN, MAVEN]
docs:
  - titre: "Gradle – Tasks"
    url: https://docs.gradle.org/current/userguide/more_about_tasks.html
defis:
  - affirmation: "Ses dépendances passent avant elle."
    reponse: vrai
    explication: "Gradle exécute d'abord les tâches requises."
    phrase: "Ses dépendances passent avant elle."
  - affirmation: "Une tâche s'exécute seule, sans ses dépendances."
    reponse: faux
    explication: "Ses dépendances passent avant elle."
    phrase: "Croire qu'une tâche s'exécute seule, sans ses dépendances."
---

## Définition

Une **task** est une **unité de travail d'un build** : compiler, tester, créer un jar. Les tâches dépendent les unes des autres et s'exécutent dans le bon ordre.

## Analogie

Une recette : on ne peut pas glacer le gâteau avant de l'avoir cuit.

## En pratique

```bash
# lance la tâche test (et la compilation avant elle)
./gradlew test

# liste les tâches disponibles
./gradlew tasks
```

## Pièges courants

- Croire qu'une tâche s'exécute seule, sans ses dépendances.
- S'étonner qu'une tâche `UP-TO-DATE` ne rejoue rien : ses entrées n'ont pas changé.

## À retenir

- Une tâche = une étape nommée du build.
- Ses dépendances passent avant elle.
