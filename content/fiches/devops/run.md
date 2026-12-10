---
mot: RUN
titre: Instruction RUN
niveau: 2
voir_aussi: [COUCHE, DOCKERFILE, CACHE]
docs:
  - titre: "Docker Docs – Dockerfile reference : RUN"
    url: https://docs.docker.com/reference/dockerfile/#run
defis:
  - affirmation: "`RUN` s'exécute à chaque démarrage du conteneur."
    reponse: faux
    explication: "Il s'exécute pendant la construction."
    phrase: "`RUN` s'exécute pendant la construction, pas au démarrage."
  - affirmation: "Chaque `RUN` crée une nouvelle couche."
    reponse: vrai
    explication: "On enchaîne les commandes avec `&&`."
    phrase: "Chaque `RUN` crée une nouvelle couche."
---

## Définition

`RUN` exécute une commande **pendant la construction** de l'image, par exemple installer un paquet. Son résultat est gravé dans une nouvelle couche.

## Analogie

Préparer la pâte la veille : c'est fait une fois, avant l'arrivée des invités.

## En pratique

```dockerfile
FROM debian:12-slim
RUN apt-get update && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/*
```

## Pièges courants

- Séparer `apt-get update` et `apt-get install` : le cache garde une vieille liste.
- Confondre `RUN` (construction) et `CMD` (démarrage).

## À retenir

- `RUN` s'exécute pendant la construction, pas au démarrage.
- Chaque `RUN` crée une nouvelle couche.
