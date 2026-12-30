---
mot: AFTER
titre: "@AfterEach"
niveau: 2
voir_aussi: ["ORDERED", "TAGS"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "@AfterEach s'exécute après chaque méthode de test."
    reponse: vrai
    explication: "C'est son rôle : nettoyer l'état entre deux tests."
    phrase: "@AfterEach : une fois par test"
  - affirmation: "@AfterAll s'exécute après chaque méthode de test."
    reponse: faux
    explication: "@AfterAll tourne une seule fois, à la fin de la classe."
    phrase: "@AfterAll : une seule fois, à la fin de la classe"
---

## Définition

Méthode exécutée **après chaque test** pour nettoyer les ressources utilisées. Sa version `@AfterAll` ne tourne qu'une fois par classe.

## Analogie

Ranger la table après chaque repas.

## En Java

```java
@AfterEach
void nettoyer() {
    base.vider(); // exécuté après chaque test
}
```

## Pièges courants

- Confondre `@AfterEach` et `@BeforeEach` : le premier s'exécute après chaque test.
- Confondre `@AfterEach` et `@AfterAll` : le second ne s'exécute qu'une fois, à la fin.

## À retenir

- @AfterEach : une fois par test
- @AfterAll : une seule fois, à la fin de la classe
