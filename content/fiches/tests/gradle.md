---
mot: GRADLE
titre: "Gradle"
niveau: 1
voir_aussi: [TASK, MAVEN, RUN]
docs:
  - titre: "Gradle – Tests Java"
    url: https://docs.gradle.org/current/userguide/java_testing.html
defis:
  - affirmation: "Le wrapper fixe la version de Gradle."
    reponse: vrai
    explication: "Tout le monde utilise la même version."
    phrase: "Le wrapper fixe la version de Gradle."
  - affirmation: "Avec une configuration manuelle, les tests JUnit 5 tournent sans `useJUnitPlatform()`."
    reponse: faux
    explication: "Sans ce réglage, ils ne sont pas exécutés."
    phrase: "Oublier `useJUnitPlatform()` : les tests JUnit 5 ne sont pas exécutés."
---

## Définition

**Gradle** est un **outil de build** : il compile, télécharge les dépendances et lance les tests. Sa configuration tient dans un fichier `build.gradle` ou `build.gradle.kts`.

## Analogie

Un chef de chantier : il connaît l'ordre des travaux et commande les matériaux.

## En pratique

```text
// build.gradle.kts
dependencies {
    testImplementation(platform("org.junit:junit-bom:5.11.4"))
    testImplementation("org.junit.jupiter:junit-jupiter")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}
tasks.test {
    useJUnitPlatform() // active JUnit 5
}
```

## Pièges courants

- Oublier `useJUnitPlatform()` : les tests JUnit 5 ne sont pas exécutés.
- Utiliser le Gradle installé sur sa machine au lieu du wrapper `./gradlew`.

## À retenir

- `./gradlew test` lance les tests.
- Le wrapper fixe la version de Gradle.
