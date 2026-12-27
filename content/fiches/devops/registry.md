---
mot: REGISTRY
titre: "Registre"
niveau: 1
voir_aussi: [BUNDLE, INSTALL, MVN]
docs:
  - titre: "Docker Docs – Registre"
    url: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-registry/
defis:
  - affirmation: "Un registre conserve des livrables versionnés."
    reponse: vrai
    explication: "La CI y publie, le serveur y puise."
    phrase: "Stocke les livrables."
  - affirmation: "Un registre d'images est un dépôt Git."
    reponse: faux
    explication: "Publier sous `latest` seul empêche de savoir ce qui tourne."
    phrase: "Un registre n'est pas un dépôt Git : il garde des livrables, pas le code."
---

## Définition

Un **registre** stocke et distribue des paquets ou des images versionnés. La CI y publie, le serveur y puise.

## Analogie

L'entrepôt où chaque lot porte son numéro.

## En pratique

```bash
docker push ghcr.io/acme/app:1.4
```

## Pièges courants

- Un registre n'est pas un dépôt Git : il garde des livrables, pas le code.
- Publier sous `latest` seul empêche de savoir ce qui tourne.

## À retenir

- Stocke les livrables.
- Versions explicites.
