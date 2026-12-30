---
mot: JFR
titre: "JFR (Flight Recorder)"
niveau: 3
voir_aussi: ["PROBES", "OTLP"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "JFR a un surcoût faible, utilisable en production."
    reponse: vrai
    explication: "Il est conçu pour enregistrer en continu."
    phrase: "Un faible surcoût permet la production"
  - affirmation: "JFR ralentit fortement la JVM et n'est pas utilisable en production."
    reponse: faux
    explication: "Son surcoût est volontairement faible."
    phrase: "Le réserver aux tests : son faible coût permet de l'utiliser en production."
---

## Définition

Enregistreur d'événements intégré à la JVM : GC, threads, allocations, I/O. Son **surcoût est faible**, ce qui permet de l'utiliser en production.

## Analogie

Une boîte noire d'avion qui note en continu ce qui se passe.

## En pratique

```bash
# démarre un enregistrement de 60 secondes sur le processus
jcmd <pid> JFR.start duration=60s filename=trace.jfr
```

## Pièges courants

- Croire qu'il est payant : il est inclus dans OpenJDK depuis Java 11.
- Le réserver aux tests : son faible coût permet de l'utiliser en production.

## À retenir

- Un faible surcoût permet la production
- Le fichier .jfr s'ouvre avec JDK Mission Control
