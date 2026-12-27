---
mot: "REST"
titre: "API REST"
niveau: 2
voir_aussi: [GRAPHQL, ENDPOINT]
docs:
  - titre: "Documentation GitHub – API REST"
    url: https://docs.github.com/en/rest/about-the-rest-api/about-the-rest-api
defis:
  - affirmation: "Une requête GET supprime la ressource."
    reponse: faux
    explication: "GET ne fait que lire."
    phrase: "Ignorer les limites de requêtes."
  - affirmation: "`gh api` parle à cette API."
    reponse: vrai
    explication: "GET lit, POST crée."
    phrase: "GET lit, POST crée."
---

## Définition

Une **API REST** expose des **ressources à des adresses**, manipulées par les méthodes HTTP.

## Analogie

Un classeur où chaque fiche a sa cote.

## En pratique

```bash
gh api repos/git/git
gh api -X GET repos/git/git/tags
```

## Pièges courants

- Ignorer les limites de requêtes.
- Oublier la pagination.

## À retenir

- GET lit, POST crée.
- Chaque ressource a une adresse.
