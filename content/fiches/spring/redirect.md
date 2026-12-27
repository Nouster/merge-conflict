---
mot: REDIRECT
titre: "Redirection"
niveau: 1
voir_aussi: ["URL", "PATH"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Une réponse 301 signale un déplacement définitif vers une autre adresse."
    reponse: vrai
    explication: "Le code 301 indique une redirection permanente."
    phrase: "3xx indique une redirection"
  - affirmation: "Une réponse 301 signale une erreur serveur de type 5xx."
    reponse: faux
    explication: "Le 301 est une redirection, pas une erreur serveur."
    phrase: "Une redirection renvoie une erreur 5xx"
---

## Définition

Réponse HTTP **3xx** qui indique au navigateur de demander une autre adresse.

## Analogie

Comme une pancarte qui indique le nouvel emplacement d'un magasin déménagé.

## En pratique

```text
HTTP/1.1 301 Moved Permanently
Location: /chats/new
```

## Pièges courants

- Une redirection renvoie une erreur 5xx
- La redirection garde la même adresse

## À retenir

- 3xx indique une redirection
- Location donne la nouvelle adresse
