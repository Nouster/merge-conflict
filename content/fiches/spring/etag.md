---
mot: ETAG
titre: "ETag"
niveau: 2
voir_aussi: ["STREAM", "NOCONTENT"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Si l'empreinte correspond, le serveur peut répondre 304 sans corps."
    reponse: vrai
    explication: "Le client réutilise sa copie locale, ce qui économise la bande passante."
    phrase: "Le serveur répond 304 si l'empreinte correspond."
  - affirmation: "Un ETag est toujours un horodatage."
    reponse: faux
    explication: "C'est souvent un hash ; une date serait l'en-tête Last-Modified."
    phrase: "Un ETag n'est pas un identifiant de ressource."
---

## Définition

En-tête qui identifie **une version** d'une ressource ; le client le renvoie via `If-None-Match` pour éviter de retélécharger.

## Analogie

Comme un numéro d'édition imprimé sur une page : s'il n'a pas changé, inutile de la racheter.

## En pratique

```http
GET /produits/42 HTTP/1.1
If-None-Match: "a7f3" # empreinte de la version connue
```

## Pièges courants

- Un ETag n'est pas un identifiant de ressource.
- Il décrit seulement la version, il ne remplace pas l'URL.

## À retenir

- Le serveur répond 304 si l'empreinte correspond.
- ShallowEtagHeaderFilter la calcule depuis le corps.
