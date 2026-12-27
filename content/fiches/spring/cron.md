---
mot: CRON
titre: "Expression cron"
niveau: 3
voir_aussi: ["TOPIC", "ENABLE"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Dans Spring, l'expression cron commence par les secondes."
    reponse: vrai
    explication: "Format : secondes, minutes, heures, jour, mois, jour de semaine."
    phrase: "Six champs, secondes d'abord"
  - affirmation: "Spring cron commence par l'année, comme dans Quartz."
    reponse: faux
    explication: "C'est le champ des secondes qui vient en premier."
    phrase: "cron commence par l'année"
---

## Définition

Expression de **planification** à champs (secondes, minutes, heures…) utilisée par `@Scheduled`.

## Analogie

Comme un réveil réglé sur « chaque lundi à 8 h ».

## En Java

```java
@Scheduled(cron = "0 0 8 * * MON") // lundi à 8 h
void rapport() { }
```

## Pièges courants

- cron commence par l'année
- cron compte les minutes en premier

## À retenir

- Six champs, secondes d'abord
- Un jour de la semaine peut être choisi
