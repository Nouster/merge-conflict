---
mot: "CONTAINER"
titre: "Conteneur"
niveau: 1
voir_aussi: ["IMAGE", "RUNNER"]
docs:
  - titre: "Documentation GitHub – Conteneur"
    url: https://docs.github.com/en/actions/get-started/understand-github-actions
defis:
  - affirmation: "Un conteneur est une machine physique."
    reponse: faux
    explication: "C'est un processus isolé."
    phrase: "Croire qu'un conteneur garde ses données après suppression."
  - affirmation: "Un job peut s'exécuter dans un conteneur."
    reponse: vrai
    explication: "Un conteneur part d'une image."
    phrase: "Un conteneur part d'une image."
---

## Définition

Un **conteneur** est une **boîte isolée** qui contient un programme et ses dépendances.

## Analogie

Un appartement meublé identique partout.

## En pratique

```bash
docker run --rm ubuntu:latest echo ok
```

## Pièges courants

- Croire qu'un conteneur garde ses données après suppression.
- Utiliser `latest` en production.

## À retenir

- Un conteneur part d'une image.
- Il est isolé du reste de la machine.
