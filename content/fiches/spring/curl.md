---
mot: CURL
titre: "curl"
niveau: 1
voir_aussi: ["CLIENT", "VERB"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "curl permet de choisir le verbe HTTP avec l'option -X."
    reponse: vrai
    explication: "L'option -X fixe la méthode de la requête."
    phrase: "curl envoie des requêtes"
  - affirmation: "curl est un serveur web qui héberge des pages."
    reponse: faux
    explication: "curl est un client en ligne de commande."
    phrase: "curl ne sait faire que du GET"
---

## Définition

Outil en ligne de commande qui **envoie** des requêtes HTTP et affiche les réponses.

## Analogie

Comme un coursier qu'on envoie porter un message et rapporter la réponse.

## En pratique

```bash
curl -i http://localhost:8080/chats # affiche les en-têtes
```

## Pièges courants

- curl ne sait faire que du GET
- curl est un serveur

## À retenir

- curl envoie des requêtes
- -X choisit le verbe
