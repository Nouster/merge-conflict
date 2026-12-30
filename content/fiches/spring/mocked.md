---
mot: MOCKED
titre: "Mocké"
niveau: 2
voir_aussi: ["SPY", "DUMMY"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Un bean remplacé dans un test ne fait pas le travail réel."
    reponse: vrai
    explication: "Il renvoie les réponses programmées pour le test."
    phrase: "Le bean réel est remplacé uniquement dans le test"
  - affirmation: "Un bean remplacé reste celui de production dans le contexte."
    reponse: faux
    explication: "Il est remplacé par un double dans le contexte de test."
    phrase: "Le bean réel est remplacé uniquement dans le test"
---

## Définition

Qualifie un objet **remplacé par un double de test**, qui renvoie des réponses prévues et ne fait pas le vrai travail. Avec Spring Boot 3.4+, `@MockitoBean` le déclare dans le contexte.

## Analogie

Un comédien qui joue le rôle d'un vrai médecin sur le plateau de test.

## En Java

```java
@MockitoBean
private ClientRepository repo; // remplacé dans le contexte Spring
```

## Pièges courants

- Croire qu'il exécute le vrai code : sans consigne, il renvoie `null`, `0` ou une liste vide.
- Garder `@MockBean` : depuis Boot 3.4, `@MockitoBean` la remplace.

## À retenir

- Le bean réel est remplacé uniquement dans le test
- Préférer @MockitoBean depuis Spring Framework 6.2
