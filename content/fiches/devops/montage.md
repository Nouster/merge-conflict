---
mot: MONTAGE
titre: Montage (bind mount)
niveau: 2
voir_aussi: [VOLUME, CONTENEUR, DEV]
docs:
  - titre: Docker Docs – Bind mounts
    url: https://docs.docker.com/engine/storage/bind-mounts/
defis:
  - affirmation: "Un montage copie le dossier dans le conteneur."
    reponse: faux
    explication: "Il le partage : les deux voient les mêmes fichiers."
    phrase: "Un montage partage le dossier : les deux voient les mêmes fichiers."
  - affirmation: "`:ro` monte un dossier en lecture seule."
    reponse: vrai
    explication: "Le conteneur ne peut pas le modifier."
    phrase: "`:ro` monte un dossier en lecture seule."
---

## Définition

Un **montage** (bind mount) rend un **dossier de l'hôte visible** dans le conteneur. Les deux côtés voient les mêmes fichiers en direct : pratique en dev pour éditer sans reconstruire.

## Analogie

Une fenêtre entre deux pièces : on voit la même table des deux côtés.

## En pratique

```bash
docker run --rm -v "$(pwd)/config:/app/config:ro" boutique:1.4.0
```

## Pièges courants

- Monter un dossier système de l'hôte : le conteneur peut le casser.
- S'en servir en prod pour les données : un volume nommé est plus sûr.

## À retenir

- Un montage partage le dossier : les deux voient les mêmes fichiers.
- `:ro` monte un dossier en lecture seule.
