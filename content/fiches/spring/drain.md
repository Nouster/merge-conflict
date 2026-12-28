---
mot: DRAIN
titre: "Arrêt progressif (drain)"
niveau: 3
voir_aussi: ["CDS", "OUTAGE"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "server.shutdown=graceful laisse finir les requêtes en cours à l'arrêt."
    reponse: vrai
    explication: "Le serveur attend les réponses avant de s'éteindre."
    phrase: "Arrêt propre"
  - affirmation: "Un arrêt immédiat termine proprement toutes les requêtes."
    reponse: faux
    explication: "Il coupe les requêtes en cours."
    phrase: "Couper d'un coup : les requêtes en cours échouent."
---

## Définition

Laisser finir les **requêtes en cours** avant d'arrêter l'application, sans en accepter de nouvelles.

## Analogie

Comme un restaurant qui ferme : on sert ceux qui sont assis, mais on ne fait plus entrer personne.

## En pratique

```properties
server.shutdown=graceful # attend les requêtes en cours
spring.lifecycle.timeout-per-shutdown-phase=30s
```

## Pièges courants

- Couper d'un coup : les requêtes en cours échouent.
- Fixer un délai trop court : les requêtes longues sont coupées quand même.

## À retenir

- Arrêt propre
- Délai configurable par phase
