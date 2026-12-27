---
mot: CONSENT
titre: "Consentement OAuth"
niveau: 3
voir_aussi: ["KEYSTORE", "SHARED"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Un consentement OAuth2 se limite aux scopes demandés."
    reponse: vrai
    explication: "L'utilisateur accorde seulement l'accès listé."
    phrase: "Accord explicite"
  - affirmation: "Un consentement donne accès à toutes les données de l'utilisateur."
    reponse: faux
    explication: "Il ne couvre que les scopes validés."
    phrase: "Le consentement est donné une seule fois pour toujours"
---

## Définition

Accord **explicite** de l'utilisateur pour qu'une application accède à certaines données.

## Analogie

Comme une autorisation signée avant qu'un livreur entre dans l'immeuble.

## En pratique

```properties
spring.security.oauth2.client.registration.github.scope=read:user # demande d'accès
```

## Pièges courants

- Le consentement est donné une seule fois pour toujours
- L'application peut lire tout le profil sans demander

## À retenir

- Accord explicite
- Périmètre limité par les scopes
