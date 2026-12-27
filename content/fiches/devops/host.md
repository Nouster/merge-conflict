---
mot: HOST
titre: "Hôte"
niveau: 1
voir_aussi: [HTTPS, PROXY, STATIC]
docs:
  - titre: "Docker Docs – Hôte"
    url: https://docs.docker.com/get-started/docker-overview/
defis:
  - affirmation: "Les conteneurs partagent le noyau de leur hôte."
    reponse: vrai
    explication: "Des conteneurs s'y partagent le noyau."
    phrase: "La machine qui exécute."
  - affirmation: "Un conteneur embarque son propre noyau, comme un hôte."
    reponse: faux
    explication: "Modifier un hôte à la main le rend unique et fragile."
    phrase: "Un conteneur n'est pas un hôte : il dépend du noyau de la machine."
---

## Définition

Un **hôte** est une machine reliée au réseau qui fait tourner des services. Des conteneurs s'y partagent le noyau.

## Analogie

L'immeuble qui loge plusieurs appartements.

## En pratique

```bash
ssh deploy@web-01 'docker ps'
```

## Pièges courants

- Un conteneur n'est pas un hôte : il dépend du noyau de la machine.
- Modifier un hôte à la main le rend unique et fragile.

## À retenir

- La machine qui exécute.
- Interchangeable si possible.
