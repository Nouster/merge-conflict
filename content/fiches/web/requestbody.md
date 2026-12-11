---
mot: REQUESTBODY
titre: "@RequestBody"
niveau: 2
voir_aussi: [CORPS, JACKSON, POST]
docs:
  - titre: Spring – @RequestBody
    url: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-methods/requestbody.html
defis:
  - affirmation: "`@RequestBody` lit les paramètres après `?`."
    reponse: faux
    explication: "Il lit le corps de la requête."
    phrase: "`@RequestBody` transforme le corps JSON en objet Java."
  - affirmation: "Un JSON mal formé dans le corps donne un 400."
    reponse: vrai
    explication: "Avant même d'entrer dans la méthode."
    phrase: "Un JSON illisible donne un 400 avant d'entrer dans la méthode."
---

## Définition

**@RequestBody** demande à Spring de **lire le corps** de la requête et de le transformer en objet Java, grâce à Jackson. Il sert surtout avec `POST`, `PUT` et `PATCH`. Si le JSON est illisible, Spring répond **400** avant d'appeler la méthode.

## Analogie

Le tri postal qui ouvre le colis et range son contenu dans les bonnes cases.

## En pratique

```http
POST /livres HTTP/1.1
Content-Type: application/json

{"titre": "Dune", "pages": "beaucoup"}

HTTP/1.1 400 Bad Request
```

## Pièges courants

- Chercher dans `@RequestParam` des données envoyées dans le corps.
- Oublier `Content-Type: application/json` côté client et recevoir un 415.

## À retenir

- `@RequestBody` transforme le corps JSON en objet Java.
- Un JSON illisible donne un 400 avant d'entrer dans la méthode.
