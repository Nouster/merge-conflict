---
mot: HTTP
titre: "HTTP"
niveau: 1
voir_aussi: ["VERB", "PUT"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "HTTP fonctionne sur le modèle requête-réponse entre client et serveur."
    reponse: vrai
    explication: "Le client envoie une requête, le serveur répond."
    phrase: "HTTP échange requêtes et réponses"
  - affirmation: "HTTP est un langage de programmation utilisé pour écrire des classes Java."
    reponse: faux
    explication: "HTTP est un protocole de communication."
    phrase: "HTTP est un langage de programmation"
---

## Définition

Protocole du web qui échange des **requêtes** et des **réponses** entre client et serveur.

## Analogie

Comme un échange de courriers avec accusé de réception.

## En pratique

```text
GET /chats HTTP/1.1
Host: localhost:8080
```

## Pièges courants

- HTTP est un langage de programmation
- HTTP ne transporte jamais de données

## À retenir

- HTTP échange requêtes et réponses
- Il repose sur des verbes
