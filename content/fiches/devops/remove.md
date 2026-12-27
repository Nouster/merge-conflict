---
mot: REMOVE
titre: "Suppression de conteneur"
niveau: 2
voir_aussi: [STATS, MEMORY, KILL]
docs:
  - titre: "Docker Docs – Suppression de conteneur"
    url: https://docs.docker.com/reference/cli/docker/container/rm/
defis:
  - affirmation: "Les volumes nommés survivent au conteneur."
    reponse: vrai
    explication: "L'image reste."
    phrase: "Efface le conteneur."
  - affirmation: "Supprimer un conteneur supprime aussi son image."
    reponse: faux
    explication: "Des fichiers non sauvés dans la couche sont perdus."
    phrase: "Supprimer un conteneur n'efface pas ses volumes nommés."
---

## Définition

**Supprimer** un conteneur efface sa couche d'écriture. L'image reste.

## Analogie

Jeter l'assiette, garder la recette.

## En pratique

```bash
docker rm web
docker rm -f db   # force s'il tourne
```

## Pièges courants

- Supprimer un conteneur n'efface pas ses volumes nommés.
- Des fichiers non sauvés dans la couche sont perdus.

## À retenir

- Efface le conteneur.
- `--rm` à la sortie.
