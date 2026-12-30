---
mot: TOPIC
titre: "Topic"
niveau: 3
voir_aussi: ["KAFKA", "OFFSET"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Dans Kafka, plusieurs groupes de consommateurs peuvent lire le même canal."
    reponse: vrai
    explication: "Chaque groupe garde sa propre position."
    phrase: "Nom du canal"
  - affirmation: "Un canal ne peut être lu que par un seul consommateur."
    reponse: faux
    explication: "Plusieurs groupes peuvent le lire."
    phrase: "Croire qu'un seul consommateur est possible : plusieurs groupes lisent le même topic."
---

## Définition

Canal **nommé** dans lequel les producteurs publient et où les consommateurs s'abonnent.

## Analogie

Comme une chaîne de radio : on écoute celle qu'on a choisie, sans connaître les animateurs.

## En Java

```java
@KafkaListener(topics = "commandes") // canal écouté
public void recevoir(String message) { }
```

## Pièges courants

- Croire que le message disparaît après lecture : dans Kafka, il reste un temps donné.
- Croire qu'un seul consommateur est possible : plusieurs groupes lisent le même topic.

## À retenir

- Nom du canal
- Producteurs publient, consommateurs écoutent
