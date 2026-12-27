---
mot: STOP
titre: "docker stop"
niveau: 1
voir_aussi: [PROXY, STATIC, DNS]
docs:
  - titre: "Docker Docs – docker stop"
    url: https://docs.docker.com/reference/cli/docker/container/stop/
defis:
  - affirmation: "`docker stop` envoie d'abord SIGTERM."
    reponse: vrai
    explication: "L'application peut se fermer proprement."
    phrase: "Arrêt propre."
  - affirmation: "`docker stop` supprime le conteneur."
    reponse: faux
    explication: "Une application qui ignore SIGTERM est tuée en pleine tâche."
    phrase: "`stop` ne supprime pas le conteneur : il reste, arrêté."
---

## Définition

**docker stop** envoie SIGTERM puis, après un délai, SIGKILL. L'application peut se fermer proprement.

## Analogie

Prévenir avant d'éteindre.

## En pratique

```bash
docker stop -t 30 web   # 30 s pour finir
```

## Pièges courants

- `stop` ne supprime pas le conteneur : il reste, arrêté.
- Une application qui ignore SIGTERM est tuée en pleine tâche.

## À retenir

- Arrêt propre.
- Le conteneur reste.
