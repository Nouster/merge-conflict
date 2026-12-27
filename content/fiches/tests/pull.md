---
mot: PULL
titre: "Pull"
niveau: 3
voir_aussi: [IMAGE, DOCKER, PUSH, CONTAINERS]
docs:
  - titre: "Docker – docker image pull"
    url: https://docs.docker.com/reference/cli/docker/image/pull/
defis:
  - affirmation: "Fixer la version d'une image aide à reproduire les tests."
    reponse: vrai
    explication: "La même version donne le même environnement."
    phrase: "Fixer la version d'image rend les tests reproductibles."
  - affirmation: "Le tag `latest` désigne toujours la même image."
    reponse: faux
    explication: "Il est déplacé à chaque nouvelle publication."
    phrase: "Se fier à `latest` et tester une image différente d'un jour à l'autre."
---

## Définition

Un **pull** **télécharge depuis un serveur ce qui manque en local**, image Docker ou commits Git. En CI, précharger les images évite que le premier test paie le téléchargement.

## Analogie

Aller chercher les ingrédients au magasin avant de commencer à cuisiner.

## En pratique

```bash
# précharge l'image utilisée par les tests
docker pull postgres:16
# Git : récupère et intègre les commits distants
git pull --rebase
```

## Pièges courants

- Se fier à `latest` et tester une image différente d'un jour à l'autre.
- Ignorer le quota d'un registre public quand la CI télécharge à chaque build.

## À retenir

- Un pull va du serveur vers la machine locale.
- Fixer la version d'image rend les tests reproductibles.
