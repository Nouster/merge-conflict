---
mot: GRACEFUL
titre: Graceful
niveau: 3
voir_aussi: [SHUTDOWN, READINESS, DESTROY]
docs:
  - titre: Spring Boot – Graceful Shutdown
    url: https://docs.spring.io/spring-boot/reference/web/graceful-shutdown.html
defis:
  - affirmation: "Avec l'arrêt en douceur, le serveur coupe immédiatement toutes les connexions."
    reponse: faux
    explication: "Il laisse finir les requêtes commencées, dans la limite d'un délai."
    phrase: "Prévoir un délai plus court que la requête la plus longue : elle est coupée quand même."
  - affirmation: "`server.shutdown=graceful` laisse terminer les appels en cours."
    reponse: vrai
    explication: "Il n'en accepte plus de nouveaux."
    phrase: "Les appels en cours se terminent."
---

## Définition

L'arrêt **graceful** (« en douceur ») **laisse finir les requêtes en cours** avant de fermer, sans en accepter de nouvelles. Il se règle avec `server.shutdown=graceful` et un délai de grâce.

## Analogie

Fermer un restaurant : on ne laisse plus entrer personne, mais on sert ceux qui sont à table.

## En pratique

```properties
server.shutdown=graceful
spring.lifecycle.timeout-per-shutdown-phase=30s
```

## Pièges courants

- Prévoir un délai plus court que la requête la plus longue : elle est coupée quand même.
- Oublier d'avertir le répartiteur de charge : il envoie encore du trafic.

## À retenir

- Les appels en cours se terminent.
- Il faut un délai de grâce.
