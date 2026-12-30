---
mot: CONSUMER
titre: "Consumer"
niveau: 1
voir_aussi: ["SERVER", "CLIENT"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un consumer lit les messages publiés sur un topic."
    reponse: vrai
    explication: "Il s'abonne au topic pour les recevoir."
    phrase: "Le consumer lit"
  - affirmation: "Un consumer publie lui-même les messages dans le topic."
    reponse: faux
    explication: "Il lit les messages, le producteur les publie."
    phrase: "Le confondre avec le producteur : le consommateur lit, il ne publie pas."
---

## Définition

Composant qui **lit** et traite les messages publiés sur une file ou un topic.

## Analogie

Comme un employé qui prend les courriers arrivés dans sa boîte.

## En Java

```java
@KafkaListener(topics = "chats") // reçoit les messages
public void recevoir(String message) {
    System.out.println(message);
}
```

## Pièges courants

- Le confondre avec le producteur : le consommateur lit, il ne publie pas.
- Croire que tous reçoivent chaque message : dans un même groupe Kafka, un seul le lit.

## À retenir

- Le consumer lit
- Il traite les messages reçus
