---
mot: RESTCLIENT
titre: RestClient de Spring
niveau: 2
voir_aussi: [HTTPCLIENT, JACKSON, REPONSE]
docs:
  - titre: Spring – REST Clients
    url: https://docs.spring.io/spring-framework/reference/integration/rest-clients.html
defis:
  - affirmation: "`RestClient` renvoie toujours du texte brut."
    reponse: faux
    explication: "Il convertit la réponse en objet Java."
    phrase: "`RestClient` convertit la réponse en objet Java."
  - affirmation: "`RestClient` lève une exception sur une réponse 4xx ou 5xx."
    reponse: vrai
    explication: "Par défaut, avec `retrieve()`."
    phrase: "Par défaut, `retrieve()` lève une exception sur un code 4xx ou 5xx."
---

## Définition

**RestClient** est le client HTTP de Spring depuis la version 6.1. Son écriture est **fluide** : `.get().uri(…).retrieve().body(Livre.class)`. Il convertit la réponse en objet grâce à Jackson, et lève une exception sur une erreur 4xx ou 5xx.

## Analogie

Un coursier qui va chercher le colis, le déballe et vous tend directement l'objet.

## En pratique

```http
GET /livres/42 HTTP/1.1
Accept: application/json

HTTP/1.1 404 Not Found
```

## Pièges courants

- Ignorer l'exception levée sur un 404 au lieu de la traiter.
- Créer un nouveau `RestClient` à chaque appel au lieu de le partager.

## À retenir

- `RestClient` convertit la réponse en objet Java.
- Par défaut, `retrieve()` lève une exception sur un code 4xx ou 5xx.
