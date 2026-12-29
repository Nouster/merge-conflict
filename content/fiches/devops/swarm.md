---
mot: SWARM
titre: Docker Swarm
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Docker Swarm
  url: https://docs.docker.com/engine/swarm/
defis:
- affirmation: Docker Swarm remplace les conteneurs d'un service qui tombent.
  reponse: vrai
  explication: Un service décrit l'état voulu.
  phrase: Un service décrit l'état voulu
- affirmation: Un conteneur lancé par docker run est répliqué automatiquement sur le cluster Swarm.
  reponse: faux
  explication: Il faut docker service ou docker stack.
  phrase: 'Utiliser docker run pour un service répliqué : il faut docker service ou docker stack.'
---

## Définition

Swarm est le **mode cluster intégré à Docker**. Il répartit les conteneurs sur plusieurs machines et remplace ceux qui tombent.

## Analogie

Une équipe de livreurs qu'un chef réorganise dès que l'un est absent.

## En pratique

```bash
docker swarm init
docker service create --name web --replicas 3 -p 80:80 nginx   # 3 copies
docker service ls
```

## Pièges courants

- Utiliser docker run pour un service répliqué : il faut docker service ou docker stack.
- Garder un seul manager en production : sa perte empêche de piloter le cluster.

## À retenir

- Un service décrit l'état voulu
- Plusieurs managers, en nombre impair
