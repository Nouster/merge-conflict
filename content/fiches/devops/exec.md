---
mot: EXEC
titre: docker exec
niveau: 2
voir_aussi: [ATTACH, CONTENEUR, DOCKER]
docs:
  - titre: Docker Docs – docker container exec
    url: https://docs.docker.com/reference/cli/docker/container/exec/
defis:
  - affirmation: "`docker exec` démarre un conteneur arrêté."
    reponse: faux
    explication: "Il ne marche que sur un conteneur qui tourne."
    phrase: "`exec` ne marche que sur un conteneur qui tourne."
  - affirmation: "Ce qu'on modifie via `exec` disparaît au prochain remplacement."
    reponse: vrai
    explication: "Le conteneur est éphémère."
    phrase: "Ce qu'on modifie via `exec` disparaît au prochain remplacement."
---

## Définition

`docker exec` lance **une commande de plus** dans un conteneur **qui tourne déjà** : ouvrir un shell, lire un fichier de config, tester le réseau.

## Analogie

Passer la tête par la porte d'une pièce occupée pour vérifier quelque chose.

## En pratique

```bash
docker exec -it boutique sh
docker exec boutique cat /app/application.properties
```

## Pièges courants

- Corriger un problème à la main dans le conteneur au lieu de corriger l'image.
- Oublier `-it` pour un shell interactif.

## À retenir

- `exec` ne marche que sur un conteneur qui tourne.
- Ce qu'on modifie via `exec` disparaît au prochain remplacement.
