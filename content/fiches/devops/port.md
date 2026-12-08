---
mot: PORT
titre: Port réseau
niveau: 2
voir_aussi: [CONTENEUR, DOCKER, COMPOSE]
docs:
  - titre: Documentation Docker – Port publishing
    url: https://docs.docker.com/engine/network/#published-ports
---

## Définition

Un **port** est un numéro qui dirige le trafic réseau vers le **bon service** d'une machine : 443 pour HTTPS, 5432 pour PostgreSQL. Avec Docker, `-p hôte:conteneur` relie un port de la machine à un port du conteneur.

## Analogie

Le numéro d'appartement sur une enveloppe : l'adresse mène à l'immeuble, le numéro à la bonne porte.

## En pratique

```bash
docker run -d -p 8080:80 nginx     # hôte 8080 → conteneur 80
curl http://localhost:8080
docker port $(docker ps -lq)       # 80/tcp -> 0.0.0.0:8080
```

## Pièges courants

- Inverser les deux nombres de `-p` : le premier est toujours celui de la machine hôte.
- Publier le port d'une base de données sur toutes les interfaces : elle devient joignable depuis Internet.

## À retenir

- Un numéro par service.
- `-p hôte:conteneur`.
