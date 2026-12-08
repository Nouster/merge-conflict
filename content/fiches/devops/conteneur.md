---
mot: CONTENEUR
titre: Conteneur
niveau: 2
voir_aussi: [DOCKER, IMAGE, ORCHESTRATION, VOLUME]
docs:
  - titre: Documentation Docker – What is a container?
    url: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
defis:
  - affirmation: "Un conteneur embarque son propre noyau, comme une machine virtuelle."
    reponse: faux
    explication: "Il partage le noyau de l'hôte."
    phrase: "Partage le noyau de l'hôte."
  - affirmation: "Les changements faits dans un conteneur en cours disparaissent à sa recréation."
    reponse: vrai
    explication: "Il est éphémère."
    phrase: "Modifier un conteneur en cours d'exécution : les changements disparaissent à la recréation."
---

## Définition

Un **conteneur** est un processus **isolé** qui embarque l'application et ses dépendances. Contrairement à une machine virtuelle, il partage le **noyau** du système hôte : il démarre en une seconde et consomme peu. Il est **éphémère** : on le jette et on en recrée un, les données à garder vont dans un volume.

## Analogie

Une chambre d'hôtel : chaque client a sa chambre isolée avec ses affaires, mais tous partagent le même bâtiment, l'eau et l'électricité.

## En pratique

```bash
docker run --rm -it eclipse-temurin:21-jre java -version   # conteneur jetable
docker ps -a                                               # conteneurs existants
docker exec -it boutique sh                                # entrer dans un conteneur
docker stop boutique && docker rm boutique
```

## Pièges courants

- Modifier un conteneur en cours d'exécution : les changements disparaissent à la recréation.
- Stocker des données dans le conteneur sans volume.
- Lancer plusieurs services dans un même conteneur.

## À retenir

- Processus isolé, léger, éphémère.
- Partage le noyau de l'hôte.
- Un service par conteneur.
