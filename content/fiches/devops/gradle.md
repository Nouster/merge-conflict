---
mot: GRADLE
titre: Gradle
niveau: 1
voir_aussi: [MAVEN, BUILD, PLUGIN]
docs:
  - titre: Gradle – User Manual
    url: https://docs.gradle.org/current/userguide/userguide.html
defis:
  - affirmation: "Gradle se configure en XML, comme Maven."
    reponse: faux
    explication: "En Groovy ou en Kotlin."
    phrase: "Gradle se configure en Groovy ou en Kotlin."
  - affirmation: "`./gradlew` lance la bonne version de Gradle sans l'installer."
    reponse: vrai
    explication: "Le « wrapper » la télécharge."
    phrase: "`./gradlew` lance la bonne version de Gradle sans l'installer."
---

## Définition

**Gradle** est un outil de build, concurrent de Maven. Il se configure en **Groovy ou Kotlin** (`build.gradle.kts`) et évite de refaire les tâches dont les entrées n'ont pas changé.

## Analogie

Un cuisinier qui garde les sauces déjà prêtes et ne refait que ce qui manque.

## En pratique

```bash
./gradlew build          # compile, teste, empaquette
ls build/libs/           # le .jar produit
```

## Pièges courants

- Lancer un `gradle` installé à la main au lieu du `./gradlew` du projet.
- Chercher le `.jar` dans `target/` : Gradle le range dans `build/libs/`.

## À retenir

- Gradle se configure en Groovy ou en Kotlin.
- `./gradlew` lance la bonne version de Gradle sans l'installer.
