---
mot: SLICE
titre: Test de tranche
niveau: 2
voir_aussi: [WEBMVCTEST, DATAJPATEST, CONTEXTE]
docs:
  - titre: Spring Boot – Auto-configured Tests
    url: https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html#testing.spring-boot-applications.autoconfigured-tests
defis:
  - affirmation: "Un test de tranche charge toute l'application pour être réaliste."
    reponse: faux
    explication: "Il ne charge qu'une partie : le web, ou les données."
    phrase: "Utiliser `@SpringBootTest` partout : la suite devient lente."
  - affirmation: "Un test de tranche démarre plus vite qu'un `@SpringBootTest`."
    reponse: vrai
    explication: "Il crée moins de beans."
    phrase: "Une partie de l'application, pas toute."
---

## Définition

Un test de **tranche** (slice) **ne charge qu'une partie de l'application** : seulement le web ou seulement les données. Il démarre plus vite qu'un `@SpringBootTest`, qui charge tout.

## Analogie

Essayer un seul étage d'une fusée au banc plutôt que toute la fusée.

## En Java

```java
@WebMvcTest(ChatController.class)     // charge seulement la couche web
class ChatControllerTest { }
```

## Pièges courants

- Utiliser `@SpringBootTest` partout : la suite devient lente.
- Oublier de fournir les beans manquants : le contexte échoue au démarrage.

## À retenir

- Une partie de l'application, pas toute.
- Plus rapide qu'un test complet.
