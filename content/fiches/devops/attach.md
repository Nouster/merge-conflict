---
mot: ATTACH
titre: docker attach
niveau: 2
voir_aussi: [DETACHE, EXEC, STDOUT]
docs:
  - titre: Docker Docs – docker container attach
    url: https://docs.docker.com/reference/cli/docker/container/attach/
defis:
  - affirmation: "`docker attach` ouvre un nouveau shell."
    reponse: faux
    explication: "Il se branche sur le processus principal."
    phrase: "`attach` se branche sur le processus principal, pas sur un nouveau shell."
  - affirmation: "Ctrl+C pendant un `attach` peut arrêter le conteneur."
    reponse: vrai
    explication: "Le signal va au processus principal."
    phrase: "Ctrl+C pendant un `attach` peut arrêter le conteneur."
---

## Définition

`docker attach` branche son terminal sur **le processus principal** d'un conteneur : on voit sa sortie en direct et on peut lui écrire. Ce n'est pas un nouveau shell.

## Analogie

Décrocher le combiné d'un appel déjà en cours.

## En pratique

```bash
docker attach boutique
# Ctrl+P puis Ctrl+Q : repartir sans arrêter le conteneur
```

## Pièges courants

- Confondre avec `exec` et taper des commandes qui partent à l'appli.
- Appuyer sur Ctrl+C et arrêter la prod.

## À retenir

- `attach` se branche sur le processus principal, pas sur un nouveau shell.
- Ctrl+C pendant un `attach` peut arrêter le conteneur.
