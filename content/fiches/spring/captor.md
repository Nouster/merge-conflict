---
mot: CAPTOR
titre: "ArgumentCaptor"
niveau: 2
voir_aussi: ["MATCHER", "SPY"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "ArgumentCaptor permet de lire les arguments passés à une dépendance simulée."
    reponse: vrai
    explication: "Il les enregistre lors de la vérification."
    phrase: "getValue() donne la valeur capturée"
  - affirmation: "ArgumentCaptor modifie les arguments avant l'appel."
    reponse: faux
    explication: "Il se contente de les capturer pour inspection."
    phrase: "Un captor remplace le mock"
---

## Définition

Objet qui **récupère les arguments** passés à une dépendance simulée, pour les inspecter après l'appel. On le déclare souvent avec `@Captor`.

## Analogie

Une caméra de surveillance qui garde une trace de ce qui est entré.

## En Java

```java
@Captor
ArgumentCaptor<Client> capteur; // récupère le Client passé
```

## Pièges courants

- Un captor remplace le mock
- On peut lire l'argument avant l'appel

## À retenir

- getValue() donne la valeur capturée
- La lecture se fait après la vérification
