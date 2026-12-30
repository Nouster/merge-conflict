---
mot: TRACEID
titre: "traceId"
niveau: 3
voir_aussi: ["MDC", "IMAGE"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Un même identifiant de trace suit une requête entre services."
    reponse: vrai
    explication: "C'est ce qui relie les logs d'une même requête."
    phrase: "Un même traceId suit une requête entre services"
  - affirmation: "Chaque service génère un traceId indépendant pour une même requête."
    reponse: faux
    explication: "Le traceId est propagé, pas recréé à chaque service."
    phrase: "Un même traceId suit une requête entre services"
---

## Définition

Identifiant unique d'une requête, propagé entre services et **affiché dans les logs** via le contexte MDC. Le motif `%X{traceId}` l'écrit dans chaque ligne.

## Analogie

Le numéro de dossier qui suit un colis à travers plusieurs centres de tri.

## En pratique

```properties
# motif de log : affiche l'identifiant de trace
logging.pattern.level=%5p [%X{traceId:-}] %m%n
```

## Pièges courants

- Croire que chaque service a le sien : il est commun à toute la requête.
- Le confondre avec le `spanId` : celui-ci désigne une seule étape.

## À retenir

- Un même traceId suit une requête entre services
- Il apparaît dans les logs grâce au MDC
