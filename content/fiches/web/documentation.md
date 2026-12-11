---
mot: DOCUMENTATION
titre: Documentation d'API
niveau: 2
voir_aussi: [OPENAPI, EXEMPLE, PORTAIL]
docs:
  - titre: OpenAPI Initiative – Getting started
    url: https://learn.openapis.org/
defis:
  - affirmation: "Une API bien nommée n'a pas besoin de documentation."
    reponse: faux
    explication: "Il faut au moins les erreurs et des exemples."
    phrase: "Elle doit couvrir les erreurs et donner des exemples."
  - affirmation: "Une documentation générée depuis le code reste à jour plus facilement."
    reponse: vrai
    explication: "Elle suit chaque changement."
    phrase: "Une documentation générée depuis le code ou OpenAPI reste plus facilement à jour."
---

## Définition

La **documentation** d'une API dit tout ce qu'il faut pour l'utiliser **sans lire son code** : adresses, paramètres, formats, codes d'erreur et exemples. Générée depuis le code ou depuis un fichier OpenAPI, elle reste plus facilement **à jour**.

## Analogie

La notice d'un meuble en kit : sans elle, on devine, et on se trompe.

## En pratique

```yaml
openapi: 3.1.0
info:
  title: API Livres
  version: 1.0.0
paths:
  /livres/{id}:
    get:
      summary: Lire un livre
```

## Pièges courants

- Écrire la doc une fois, puis la laisser vieillir pendant que l'API change.
- Documenter les cas qui marchent et oublier les erreurs.

## À retenir

- Une documentation générée depuis le code ou OpenAPI reste plus facilement à jour.
- Elle doit couvrir les erreurs et donner des exemples.
