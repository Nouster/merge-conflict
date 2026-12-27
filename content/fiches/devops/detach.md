---
mot: DETACH
titre: "Mode détaché"
niveau: 3
voir_aussi: [REMOVE, IMAGES, SCALE]
docs:
  - titre: "Docker Docs – Mode détaché"
    url: https://docs.docker.com/engine/containers/run/
defis:
  - affirmation: "`-d` lance le conteneur en arrière-plan."
    reponse: vrai
    explication: "En mode **détaché**, le conteneur tourne en arrière-plan et le terminal est rendu."
    phrase: "`-d`."
  - affirmation: "Un conteneur détaché est forcément surveillé."
    reponse: faux
    explication: "Un processus qui finit arrête le conteneur."
    phrase: "Détaché ne veut pas dire surveillé : il faut lire ses logs."
---

## Définition

En mode **détaché**, le conteneur tourne en arrière-plan et le terminal est rendu.

## Analogie

Lancer une machine à laver et partir.

## En pratique

```bash
docker run -d --name web nginx
docker logs web
```

## Pièges courants

- Détaché ne veut pas dire surveillé : il faut lire ses logs.
- Un processus qui finit arrête le conteneur.

## À retenir

- `-d`.
- Arrière-plan.
