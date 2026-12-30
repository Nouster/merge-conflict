---
mot: KILL
titre: "docker kill"
niveau: 2
voir_aussi: [MEMORY, INSPECT, EXEC]
docs:
  - titre: "Docker Docs – docker kill"
    url: https://docs.docker.com/reference/cli/docker/container/kill/
defis:
  - affirmation: "`docker kill` ne laisse pas le temps de finir."
    reponse: vrai
    explication: "**docker kill** envoie SIGKILL : le processus est arrêté sans pouvoir réagir."
    phrase: "Arrêt immédiat."
  - affirmation: "`docker kill` arrête proprement l'application."
    reponse: faux
    explication: "Des écritures en cours peuvent être perdues."
    phrase: "Ce n'est pas un arrêt propre : préférer `stop` quand c'est possible."
---

## Définition

**docker kill** envoie SIGKILL : le processus est arrêté sans pouvoir réagir.

## Analogie

Couper le courant d'un coup.

## En pratique

```bash
docker kill web
```

## Pièges courants

- Ce n'est pas un arrêt propre : préférer `stop` quand c'est possible.
- Des écritures en cours peuvent être perdues.

## À retenir

- Arrêt immédiat.
- En dernier recours.
