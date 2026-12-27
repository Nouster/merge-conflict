---
mot: STATS
titre: "docker stats"
niveau: 2
voir_aussi: [TTY, REMOVE, MEMORY]
docs:
  - titre: "Docker Docs – docker stats"
    url: https://docs.docker.com/reference/cli/docker/container/stats/
defis:
  - affirmation: "`docker stats` montre la mémoire en direct."
    reponse: vrai
    explication: "**docker stats** montre la consommation de CPU, mémoire et réseau en direct."
    phrase: "Ressources en direct."
  - affirmation: "`docker stats` garde l'historique des mesures."
    reponse: faux
    explication: "Sans limite fixée, le pourcentage de mémoire se rapporte à l'hôte."
    phrase: "C'est un instantané, pas un historique."
---

## Définition

**docker stats** montre la consommation de CPU, mémoire et réseau en direct.

## Analogie

Le tableau de bord.

## En pratique

```bash
docker stats --no-stream
```

## Pièges courants

- C'est un instantané, pas un historique.
- Sans limite fixée, le pourcentage de mémoire se rapporte à l'hôte.

## À retenir

- Ressources en direct.
- Pour un diagnostic.
