---
mot: START
titre: "Start"
niveau: 1
voir_aussi: [FTP, OUTAGE, REVERT]
docs:
  - titre: "Docker Docs – docker start"
    url: https://docs.docker.com/reference/cli/docker/container/start/
defis:
  - affirmation: "`docker start` relance un conteneur existant."
    reponse: vrai
    explication: "`npm start` lance l'application."
    phrase: "Relance l'existant."
  - affirmation: "`docker start` crée un nouveau conteneur."
    reponse: faux
    explication: "Les réglages ne changent pas au redémarrage."
    phrase: "`start` ne crée pas de conteneur : c'est `run`."
---

## Définition

**Start** lance un service ou un conteneur existant : `systemctl start api`, `docker start web`, qui garde ses réglages. `npm start` lance l'application.

## Analogie

Rallumer une machine déjà installée.

## En pratique

```bash
docker start web
docker ps
```

## Pièges courants

- `start` ne crée pas de conteneur : c'est `run`.
- Les réglages ne changent pas au redémarrage.

## À retenir

- Relance l'existant.
- `run` crée, `start` reprend.
