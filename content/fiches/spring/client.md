---
mot: CLIENT
titre: "Client"
niveau: 1
voir_aussi: ["SERVER", "BROWSER"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un navigateur est un exemple de client HTTP."
    reponse: vrai
    explication: "Il envoie des requêtes et reçoit des réponses."
    phrase: "Le client demande"
  - affirmation: "Un client HTTP ne peut jamais envoyer de requête."
    reponse: faux
    explication: "Envoyer des requêtes est son rôle principal."
    phrase: "Croire que le client héberge les données : il les demande au serveur."
---

## Définition

Programme qui **envoie** des requêtes à un serveur et exploite ses réponses.

## Analogie

Comme le client d'un restaurant qui passe commande auprès du service.

## En Java

```java
private final RestClient client = RestClient.create(); // envoie des requêtes
```

## Pièges courants

- Croire que le client héberge les données : il les demande au serveur.
- Réduire le client au navigateur : une appli mobile ou un autre service en est un aussi.

## À retenir

- Le client demande
- Le serveur répond
