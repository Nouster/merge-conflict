---
mot: "ENDPOINT"
titre: "Point d'accès"
niveau: 2
voir_aussi: [REST, PAYLOAD]
docs:
  - titre: "Documentation GitHub – Point d'accès"
    url: https://docs.github.com/en/rest/using-the-rest-api/getting-started-with-the-rest-api
defis:
  - affirmation: "Toutes les demandes d'une API REST vont à la même adresse."
    reponse: faux
    explication: "Chaque ressource a la sienne."
    phrase: "Deviner l'adresse au lieu de lire la documentation."
  - affirmation: "`gh api` appelle un endpoint."
    reponse: vrai
    explication: "Chaque adresse rend un service."
    phrase: "Chaque adresse rend un service."
---

## Définition

Un **endpoint** est une **adresse précise** d'une API, associée à une méthode.

## Analogie

Un guichet dédié à une seule démarche.

## En pratique

```bash
gh api repos/git/git/branches
```

## Pièges courants

- Deviner l'adresse au lieu de lire la documentation.
- Oublier la pagination.

## À retenir

- Chaque adresse rend un service.
- La méthode HTTP compte.
