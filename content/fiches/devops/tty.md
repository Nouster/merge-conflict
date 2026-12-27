---
mot: TTY
titre: "Pseudo-terminal"
niveau: 2
voir_aussi: [DEPENDS, ATTACH, STATS]
docs:
  - titre: "Docker Docs – Pseudo-terminal"
    url: https://docs.docker.com/reference/cli/docker/container/exec/
defis:
  - affirmation: "`-t` alloue un terminal."
    reponse: vrai
    explication: "`-t` en alloue un au conteneur."
    phrase: "Terminal alloué."
  - affirmation: "`-t` seul suffit à saisir des commandes."
    reponse: faux
    explication: "En CI, il n'y a pas de terminal à fournir."
    phrase: "Sans `-i`, le terminal ne reçoit pas la saisie."
---

## Définition

Un **TTY** est un terminal. `-t` en alloue un au conteneur.

## Analogie

Un clavier et un écran branchés.

## En pratique

```bash
docker exec -it web sh
```

## Pièges courants

- Sans `-i`, le terminal ne reçoit pas la saisie.
- En CI, il n'y a pas de terminal à fournir.

## À retenir

- Terminal alloué.
- `-it` pour l'interactif.
