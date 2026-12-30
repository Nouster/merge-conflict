---
mot: RUN
titre: "RUN et docker run"
niveau: 2
voir_aussi: [DOCKERFILE, CACHE]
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

Dans un Dockerfile, `RUN` exécute une commande **pendant la construction** de l'image et grave le résultat dans une couche. En ligne de commande, `docker run` crée et démarre un **nouveau conteneur** à partir d'une image.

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
