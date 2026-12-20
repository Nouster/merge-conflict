---
mot: ASSERTJ
titre: AssertJ
niveau: 2
voir_aussi: [JUNIT, MOCKBEAN, FIXTURE]
docs:
  - titre: AssertJ – Documentation
    url: https://assertj.github.io/doc/
defis:
  - affirmation: "AssertJ remplace JUnit et exécute lui-même les tests."
    reponse: faux
    explication: "Il ne fait que vérifier les résultats, JUnit exécute les tests."
    phrase: "Importer `assertEquals` de JUnit à la place : on perd les messages d'erreur détaillés."
  - affirmation: "AssertJ est fourni par `spring-boot-starter-test`."
    reponse: vrai
    explication: "Avec JUnit et Mockito."
    phrase: "Vérifications enchaînées."
---

## Définition

**AssertJ** est une **bibliothèque d'assertions fluides** : on enchaîne les vérifications comme une phrase. Elle fait partie du starter de test de Spring Boot.

## Analogie

Une dictée où chaque propriété se contrôle l'une après l'autre : « le mot a quatre lettres, commence par C, finit par T ».

## En Java

```java
assertThat(chats)
    .hasSize(2)
    .extracting(Chat::getNom)
    .contains("Felix");
```

## Pièges courants

- Importer `assertEquals` de JUnit à la place : on perd les messages d'erreur détaillés.
- Chaîner trop de vérifications : un test n'en teste plus qu'une seule à la fois.

## À retenir

- Vérifications enchaînées.
- Incluse dans le starter de test.
