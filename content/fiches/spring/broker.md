---
mot: BROKER
titre: "Message broker"
niveau: 3
voir_aussi: ["RABBIT", "SHARED"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Un broker découple les applications qui produisent et consomment des messages."
    reponse: vrai
    explication: "Elles ne se parlent pas directement."
    phrase: "Découple producteurs et consommateurs"
  - affirmation: "Un broker est une base relationnelle pour les requêtes SQL."
    reponse: faux
    explication: "C'est un intermédiaire de messages."
    phrase: "S'en servir comme d'une base de données : il transporte des messages, il ne remplace pas le stockage."
---

## Définition

Intermédiaire qui **reçoit les messages** des producteurs et les transmet aux consommateurs.

## Analogie

Comme une agence postale qui trie le courrier entre expéditeurs et destinataires.

## En pratique

```properties
spring.activemq.broker-url=tcp://localhost:61616 # adresse du broker
```

## Pièges courants

- Croire qu'il traite les messages : il les reçoit et les distribue, les consommateurs les traitent.
- S'en servir comme d'une base de données : il transporte des messages, il ne remplace pas le stockage.

## À retenir

- Découple producteurs et consommateurs
- Route et stocke les messages
