---
mot: ORDERED
titre: "Tests ordonnés"
niveau: 2
voir_aussi: ["TAGS", "AFTER"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Sans configuration, JUnit 5 n'exécute pas forcément les tests dans l'ordre du fichier."
    reponse: vrai
    explication: "Son ordre est déterministe mais peu évident."
    phrase: "Un test ne doit pas dépendre d'un autre"
  - affirmation: "JUnit exécute toujours les tests dans l'ordre écrit."
    reponse: faux
    explication: "L'ordre par défaut n'est pas celui du fichier."
    phrase: "Compter sur l'ordre du fichier : JUnit ne le garantit pas."
---

## Définition

Tests exécutés selon un **ordre défini** explicitement, au lieu d'un ordre non garanti. Il s'active avec `@TestMethodOrder`.

## Analogie

Une liste de tâches numérotées à suivre dans l'ordre.

## En Java

```java
@TestMethodOrder(MethodOrderer.OrderAnnotation.class) // suit les @Order
class ClientTest {
    @Test @Order(1) void creation() {
    }
}
```

## Pièges courants

- Rendre les tests dépendants entre eux : un échec entraîne tous les suivants.
- Compter sur l'ordre du fichier : JUnit ne le garantit pas.

## À retenir

- Un test ne doit pas dépendre d'un autre
- @TestMethodOrder définit l'ordre de la classe
