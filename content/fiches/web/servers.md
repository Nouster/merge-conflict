---
mot: SERVERS
titre: Clé servers d'OpenAPI
niveau: 2
voir_aussi: [PORTAL, MODEL]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Server
defis:
  - reponse: vrai
    affirmation: "La clé servers liste les URL de base de l'API."
    explication: "Chaque entrée donne une URL, éventuellement décrite."
    phrase: "La clé servers liste les URL de base de l'API."
  - reponse: faux
    affirmation: "Sans clé servers, un outil connaît toujours l'URL de base sans indication."
    explication: "Il doit deviner ou demander l'URL, faute de clé servers."
    phrase: "Sans clé servers, les outils doivent deviner l'URL de base de l'API."
---

## Définition

La clé **servers** d'un document OpenAPI liste les URL de base auxquelles un client peut joindre l'API. Chaque entrée peut porter une description, comme production ou test.

## Analogie

C'est l'annuaire des adresses d'un service : on choisit l'étage où l'on veut aller.

## En pratique

```yaml
servers:
  - url: https://api.exemple.com/v1
    description: Production
  - url: https://staging.exemple.com/v1
    description: Test
```

## Pièges courants

- Sans clé servers, les outils doivent deviner l'URL de base de l'API.
- Une URL de test listée ici ne modifie pas le comportement de l'API qui la sert.

## À retenir

- La clé servers liste les URL de base de l'API.
- Un même fichier peut déclarer production et préproduction.
