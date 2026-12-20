---
mot: WEBMVCTEST
titre: WebMvcTest
niveau: 2
voir_aussi: [MOCKMVC, SLICE, CONTROLLER]
docs:
  - titre: Spring Boot – Auto-configured Spring MVC Tests
    url: https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html#testing.spring-boot-applications.spring-mvc-tests
defis:
  - affirmation: "`@WebMvcTest` charge aussi les services et la base de données."
    reponse: faux
    explication: "Elle ne charge que la couche web."
    phrase: "Oublier de simuler le service : le contexte échoue (`NoSuchBeanDefinitionException`)."
  - affirmation: "Avec `@WebMvcTest`, les services doivent être remplacés par des doublures."
    reponse: vrai
    explication: "Ils ne sont pas dans le contexte."
    phrase: "Couche web seule."
---

## Définition

`@WebMvcTest` **charge seulement la couche web** : contrôleurs, filtres, conversions JSON. Les services dont dépend le contrôleur sont à remplacer par des doublures.

## Analogie

Répéter le rôle d'accueil sans la cuisine : les plats sont simulés.

## En Java

```java
@WebMvcTest(ChatController.class)
class ChatControllerTest {
    @Autowired MockMvc mvc;
    @MockBean ChatService service;
}
```

## Pièges courants

- Oublier de simuler le service : le contexte échoue (`NoSuchBeanDefinitionException`).
- Y chercher des règles métier : elles se testent ailleurs.

## À retenir

- Couche web seule.
- Services à doubler.
