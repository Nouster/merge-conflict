---
mot: REGISTRY
titre: "Registry"
niveau: 1
voir_aussi: ["DATA", "APP"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Eureka sert de registre où les services s'enregistrent pour être découverts."
    reponse: vrai
    explication: "C'est son rôle dans une architecture microservices."
    phrase: "Le registry liste les services"
  - affirmation: "Un registry stocke les données métier des utilisateurs."
    reponse: faux
    explication: "Il ne conserve que la liste des services disponibles."
    phrase: "Le registry liste les services"
---

## Définition

Annuaire où des services **s'inscrivent** pour être trouvés par les autres services.

## Analogie

Comme un annuaire téléphonique qui liste qui répond à quel numéro.

## En pratique

```yaml
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka
```

## Pièges courants

- Le confondre avec une base métier : il ne garde que l'adresse des services.
- Oublier de s'y inscrire : les autres services ne nous trouvent pas.

## À retenir

- Le registry liste les services
- Eureka est un registry courant
