---
mot: HAMCREST
titre: "Hamcrest"
niveau: 2
voir_aussi: ["MATCHER", "ASSERT"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Hamcrest fournit des matchers comme containsString."
    reponse: vrai
    explication: "Ce sont des prédicats prêts à l'emploi."
    phrase: "Hamcrest fournit des prédicats réutilisables"
  - affirmation: "Hamcrest est un framework de conteneurs Docker."
    reponse: faux
    explication: "Hamcrest fournit des matchers pour les vérifications."
    phrase: "Hamcrest remplace JUnit"
---

## Définition

Bibliothèque de **matchers** qui rend les vérifications lisibles, par exemple `containsString`. Elle s'utilise souvent avec `assertThat`.

## Analogie

Une grille de critères lisibles en phrases, au lieu de chiffres bruts.

## En Java

```java
@Test
void nomContient() {
    assertThat(client.getNom(), containsString("Ali")); // matcher lisible
}
```

## Pièges courants

- Hamcrest remplace JUnit
- Un matcher Hamcrest ne peut pas être personnalisé

## À retenir

- Hamcrest fournit des prédicats réutilisables
- assertThat reçoit une valeur et un matcher
