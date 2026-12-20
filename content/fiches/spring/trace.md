---
mot: TRACE
titre: Trace
niveau: 3
voir_aussi: [REQUEST, HEADER, MICROMETER]
docs:
  - titre: Spring Boot – Tracing
    url: https://docs.spring.io/spring-boot/reference/actuator/tracing.html
defis:
  - affirmation: "Un identifiant de trace est regénéré à chaque service traversé."
    reponse: faux
    explication: "Il se propage tel quel d'un service à l'autre."
    phrase: "Perdre l'en-tête à un appel sortant : la trace est coupée en deux."
  - affirmation: "Un en-tête `traceparent` transporte l'identifiant de trace entre deux services."
    reponse: vrai
    explication: "C'est le standard W3C."
    phrase: "Un identifiant qui suit la requête."
---

## Définition

Une **trace** suit **une requête de bout en bout**, à travers tous les services qu'elle traverse. Un identifiant (`traceId`) se propage dans un en-tête, et chaque étape est un span.

## Analogie

Le numéro de suivi d'un colis : on le retrouve à chaque centre de tri.

## En pratique

```text
2024-05-02 INFO [boutique,6f8b1c3d9a2e4f07,a41c9d0b] Commande passée
#           [nom du service, traceId, spanId]
```

## Pièges courants

- Perdre l'en-tête à un appel sortant : la trace est coupée en deux.
- Tracer 100 % des requêtes en production sans échantillonner : coût inutile.

## À retenir

- Un identifiant qui suit la requête.
- Il passe par un en-tête HTTP.
