---
mot: CONFIGURATION
titre: Configuration
niveau: 2
voir_aussi: [BEAN, IMPORT, PROXY]
docs:
  - titre: Spring Framework – Using the @Configuration annotation
    url: https://docs.spring.io/spring-framework/reference/core/beans/java/configuration-annotation.html
defis:
  - affirmation: "Une classe `@Configuration` ne peut contenir qu'une seule méthode `@Bean`."
    reponse: faux
    explication: "Elle peut en contenir autant que nécessaire."
    phrase: "Créer le même bean avec `new` à la main au lieu de passer par la méthode `@Bean` : le conteneur ne le gère plus."
  - affirmation: "Deux appels à une méthode `@Bean` d'une classe `@Configuration` renvoient le même objet."
    reponse: vrai
    explication: "Spring proxifie la classe pour renvoyer le bean existant."
    phrase: "Spring proxifie la classe : le bean reste unique."
---

## Définition

Une classe **`@Configuration`** **déclare des beans à la main**, un par méthode `@Bean`. On l'utilise quand on ne peut pas annoter la classe (bibliothèque tierce) ou pour construire un objet avec réglages.

## Analogie

Le plan d'aménagement d'un magasin : il liste chaque meuble à installer, et où.

## En Java

```java
@Configuration
class HorlogeConfig {
    @Bean
    Horloge horloge() { return Horloge.systemUTC(); }
}
```

## Pièges courants

- Créer le même bean avec `new` à la main au lieu de passer par la méthode `@Bean` : le conteneur ne le gère plus.
- Annoter une bibliothèque tierce avec `@Component` : impossible, on ne modifie pas son code ; on la déclare ici.

## À retenir

- Une méthode `@Bean` = un bean déclaré à la main.
- Spring proxifie la classe : le bean reste unique.
