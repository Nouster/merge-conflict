---
mot: GRADLE
titre: "Gradle"
niveau: 1
voir_aussi: ["POM", "BUILD"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Gradle décrit ses projets dans des scripts en Groovy ou en Kotlin."
    reponse: vrai
    explication: "Ces scripts sont le format de configuration Gradle."
    phrase: "Gradle est un outil de build"
  - affirmation: "Gradle ne gère pas les dépendances des projets."
    reponse: faux
    explication: "Il gère les dépendances comme Maven."
    phrase: "Lancer un Gradle installé à part : `gradlew` garantit la même version pour tous."
---

## Définition

Outil de **build** qui décrit le projet dans des scripts en Groovy ou Kotlin, alternative à Maven.

## Analogie

Comme une recette écrite en langage de programmation plutôt qu'en liste fixe.

## En pratique

```text
plugins { id 'java' } // plugin Java de Gradle
```

## Pièges courants

- Le prendre pour un langage : c'est un outil, ses scripts s'écrivent en Groovy ou en Kotlin.
- Lancer un Gradle installé à part : `gradlew` garantit la même version pour tous.

## À retenir

- Gradle est un outil de build
- Ses scripts sont en Groovy ou Kotlin
