---
mot: GRADLE
titre: Gradle
niveau: 2
voir_aussi: [MAVEN, BUILD, ARTEFACT]
docs:
  - titre: Documentation Gradle
    url: https://docs.gradle.org/current/userguide/userguide.html
---

## Définition

**Gradle** est un outil de build Java, comme Maven, mais configuré par un **script** (`build.gradle.kts` en Kotlin) plutôt que par un fichier XML. Il ne refait que les tâches dont les entrées ont changé, ce qui accélère les builds.

## Analogie

Une recette écrite à la main que l'on peut adapter, face au formulaire à cases de Maven : plus souple, mais chacun l'écrit un peu à sa façon.

## En pratique

```bash
./gradlew build          # le wrapper télécharge la bonne version de Gradle
./gradlew test --tests "*PanierTest"
ls build/libs/           # api-1.4.0.jar
```

## Pièges courants

- Lancer `gradle` installé sur sa machine au lieu de `./gradlew` : la version diffère de celle de la CI.
- Mettre de la logique compliquée dans le script de build : plus personne ne comprend le build.

## À retenir

- Outil de build Java configuré par script.
- Toujours passer par `./gradlew`.
- Ne refait que ce qui a changé.
