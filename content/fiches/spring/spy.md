---
mot: SPY
titre: "Spy (Mockito)"
niveau: 2
voir_aussi: ["MOCKED", "CAPTOR"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Avec un spy, les méthodes non stubbées appellent le code réel."
    reponse: vrai
    explication: "C'est la différence principale avec un mock pur."
    phrase: "Un spy garde le comportement réel"
  - affirmation: "Un spy ignore toujours le code réel de l'objet."
    reponse: faux
    explication: "Il l'appelle sauf si une méthode a été remplacée."
    phrase: "Un spy est un mock vide"
---

## Définition

Objet **réel** dont on peut observer les appels et remplacer certaines méthodes. Les méthodes non remplacées gardent leur **comportement réel**.

## Analogie

Un employé qu'on suit discrètement : il travaille normalement, mais on note ce qu'il fait.

## En Java

```java
@Spy
private List<String> noms = new ArrayList<>(); // vrai objet, observé
```

## Pièges courants

- Un spy est un mock vide
- Un spy ne peut jamais être vérifié

## À retenir

- Un spy garde le comportement réel
- Pour stubber un spy, préférer doReturn
