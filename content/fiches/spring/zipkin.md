---
mot: ZIPKIN
titre: "Zipkin"
niveau: 3
voir_aussi: ["LATENCY", "OVERHEAD"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Zipkin permet de voir le temps passé dans chaque service d'une requête."
    reponse: vrai
    explication: "Chaque étape est représentée par un span dans la trace."
    phrase: "Trace = suite de spans"
  - affirmation: "Zipkin remplace la base de données de l'application."
    reponse: faux
    explication: "C'est un outil de traçage, pas un stockage métier."
    phrase: "Y chercher les logs : Zipkin montre des traces, pas des messages."
---

## Définition

Serveur de **traçage distribué** qui affiche le temps passé dans chaque service.

## Analogie

Comme le ticket de suivi d'un colis qui indique chaque centre traversé.

## En pratique

```yaml
spring:
  zipkin:
    base-url: http://localhost:9411 # adresse du serveur
```

## Pièges courants

- Y chercher les logs : Zipkin montre des traces, pas des messages.
- L'installer pour une seule application : il est utile quand une requête traverse plusieurs services.

## À retenir

- Trace = suite de spans
- Montre où le temps est perdu
