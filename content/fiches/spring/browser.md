---
mot: BROWSER
titre: "Navigateur"
niveau: 1
voir_aussi: ["CLIENT", "HTTP"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un navigateur est un client HTTP qui affiche les pages reçues."
    reponse: vrai
    explication: "Il envoie des requêtes et affiche les réponses."
    phrase: "Le navigateur est un client HTTP"
  - affirmation: "Un navigateur héberge lui-même les pages web qu'il affiche."
    reponse: faux
    explication: "Il les télécharge depuis un serveur distant."
    phrase: "Croire qu'il exécute le code Java du serveur : il ne reçoit que la réponse."
---

## Définition

Logiciel qui **affiche** les pages web en envoyant des requêtes HTTP pour les charger.

## Analogie

Comme le lecteur d'un livre qui demande chaque chapitre à la bibliothèque.

## En pratique

```bash
xdg-open http://localhost:8080 # ouvre la page dans le navigateur
```

## Pièges courants

- Croire qu'il exécute le code Java du serveur : il ne reçoit que la réponse.
- Tester une API avec la seule barre d'adresse : elle n'envoie que des `GET`.

## À retenir

- Le navigateur est un client HTTP
- Il affiche les réponses
