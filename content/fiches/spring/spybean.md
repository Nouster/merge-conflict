---
mot: SPYBEAN
titre: SpyBean
niveau: 2
voir_aussi: [MOCKBEAN, MOCKMVC, SERVICE]
docs:
  - titre: Spring Boot – Mocking and Spying Beans
    url: https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html#testing.spring-boot-applications.mocking-beans
defis:
  - affirmation: "Un SpyBean remplace tout le comportement du vrai bean par un faux."
    reponse: faux
    explication: "Il garde le vrai comportement, sauf là où on le contourne."
    phrase: "Le confondre avec une doublure complète : le vrai code est exécuté."
  - affirmation: "Un SpyBean permet de vérifier qu'une méthode a bien été appelée."
    reponse: vrai
    explication: "Il enregistre les appels."
    phrase: "Vrai comportement, appels observés."
---

## Définition

Un **SpyBean** est le **vrai bean enveloppé d'un espion** : son code réel s'exécute, mais on peut vérifier les appels reçus ou en remplacer un seul.

## Analogie

Un enquêteur qui suit quelqu'un sans le gêner : l'action se déroule, il note chaque geste.

## En Java

```java
@SpyBean Horloge horloge;            // vraie horloge, mais on regarde ses appels

@Test void lit() { verify(horloge).maintenant(); }
```

## Pièges courants

- Le confondre avec une doublure complète : le vrai code est exécuté.
- Espionner partout : les tests deviennent liés à l'implémentation.

## À retenir

- Vrai comportement, appels observés.
- On peut n'en remplacer qu'une méthode.
