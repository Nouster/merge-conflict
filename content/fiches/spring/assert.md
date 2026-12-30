---
mot: ASSERT
titre: "Assert"
niveau: 2
voir_aussi: ["AFTER", "TAGS"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Un test sans vérification explicite passe si aucune exception n'est levée."
    reponse: vrai
    explication: "JUnit considère le test réussi sans erreur levée."
    phrase: "Un test doit contenir au moins une vérification"
  - affirmation: "Un test sans vérification échoue toujours."
    reponse: faux
    explication: "Il réussit tant qu'aucune exception n'est levée."
    phrase: "Oublier toute vérification : le test passe sans rien prouver."
---

## Définition

Vérification qui fait **échouer le test** si la condition sur le résultat est fausse, comme `assertEquals`. Sans elle, un test peut passer sans rien prouver.

## Analogie

Un contrôle de pesée : si le poids ne correspond pas, on refuse le colis.

## En Java

```java
@Test
void somme() {
    assertEquals(4, 2 + 2); // échoue si le résultat diffère
}
```

## Pièges courants

- Réserver `assertEquals` aux nombres : il compare aussi des textes et des objets.
- Oublier toute vérification : le test passe sans rien prouver.

## À retenir

- Un test doit contenir au moins une vérification
- assertEquals prend l'attendu en premier
