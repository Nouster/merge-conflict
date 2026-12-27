---
mot: PRUNE
titre: "Nettoyage prune"
niveau: 3
voir_aussi: [DIGEST, SLIM, DOCKER]
docs:
  - titre: "Docker Docs – Nettoyage prune"
    url: https://docs.docker.com/engine/manage-resources/pruning/
defis:
  - affirmation: "`prune` libère de la place."
    reponse: vrai
    explication: "**prune** supprime les objets inutilisés pour libérer de la place."
    phrase: "Retire l'inutilisé."
  - affirmation: "`prune --volumes` ne peut rien faire perdre."
    reponse: faux
    explication: "Sans nettoyage, le disque se remplit."
    phrase: "`prune -a --volumes` peut effacer des données : ce n'est pas anodin."
---

## Définition

**prune** supprime les objets inutilisés pour libérer de la place.

## Analogie

Tailler une haie.

## En pratique

```bash
docker image prune -f
docker system df
```

## Pièges courants

- `prune -a --volumes` peut effacer des données : ce n'est pas anodin.
- Sans nettoyage, le disque se remplit.

## À retenir

- Retire l'inutilisé.
- Attention aux volumes.
