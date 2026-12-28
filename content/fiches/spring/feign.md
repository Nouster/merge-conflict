---
mot: FEIGN
titre: "OpenFeign"
niveau: 3
voir_aussi: ["LOGGERS", "OTLP"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Avec OpenFeign, l'implémentation du client est générée."
    reponse: vrai
    explication: "On ne code que l'interface et ses annotations."
    phrase: "On déclare une interface, Spring génère le code"
  - affirmation: "OpenFeign exige d'écrire à la main chaque requête HTTP."
    reponse: faux
    explication: "L'interface suffit, la requête est générée."
    phrase: "Écrire l'appel HTTP à la main : Feign le crée à partir de l'interface."
---

## Définition

Client HTTP **déclaratif** de Spring Cloud : on écrit une interface avec des annotations, et l'implémentation HTTP est **générée**.

## Analogie

Une télécommande : on appuie sur un bouton, le téléviseur fait le reste.

## En Java

```java
@FeignClient(name = "catalogue") // service distant appelé par son nom
public interface CatalogueClient {
    @GetMapping("/produits")
    List<String> produits();
}
```

## Pièges courants

- Écrire l'appel HTTP à la main : Feign le crée à partir de l'interface.
- Croire qu'Eureka est obligatoire : une adresse fixe dans `url` suffit.

## À retenir

- On déclare une interface, Spring génère le code
- Un appel distant s'écrit comme un appel local
