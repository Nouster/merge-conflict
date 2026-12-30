---
mot: SLO
titre: "SLO"
niveau: 3
voir_aussi: ["PROFILER", "REPORT"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Un SLO fixe un objectif mesurable, comme un pourcentage de requêtes rapides."
    reponse: vrai
    explication: "Il se chiffre et se suit dans le temps."
    phrase: "Un SLO est un objectif chiffré"
  - affirmation: "Un SLO est une garantie qui empêche toute panne."
    reponse: faux
    explication: "Il fixe un objectif mesurable, sans empêcher les pannes."
    phrase: "Viser 100 % : c'est hors de prix et bloque toute évolution."
---

## Définition

Objectif de **niveau de service** : un seuil mesurable à respecter, par exemple 99 % des requêtes sous 300 ms. Micrometer peut le suivre via la configuration `distribution.slo`.

## Analogie

Une promesse de livraison : neuf colis sur dix arrivent en moins de deux jours.

## En pratique

```properties
# compte les requêtes sous 300 ms et 1 s
management.metrics.distribution.slo.http.server.requests=300ms,1s
```

## Pièges courants

- Viser 100 % : c'est hors de prix et bloque toute évolution.
- Confondre SLO et SLA : le premier est un objectif interne, le second un contrat.

## À retenir

- Un SLO est un objectif chiffré
- Il se mesure sur une fenêtre de temps
