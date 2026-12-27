---
mot: ALWAYS
titre: "Always"
niveau: 2
voir_aussi: [NEEDS, STRING, WINDOWS]
docs:
  - titre: "Docker Docs – Politique always"
    url: https://docs.docker.com/engine/containers/start-containers-automatically/
defis:
  - affirmation: "La politique always relance un conteneur arrêté par un crash."
    reponse: vrai
    explication: "Elle vise les services permanents."
    phrase: "Toujours relancé."
  - affirmation: "La politique always corrige la cause d'un crash."
    reponse: faux
    explication: "Elle convient mal à une tâche qui doit se terminer."
    phrase: "Relancer sans fin ne répare rien : une boucle de crashs reste un bug."
---

## Définition

**Always** veut dire « à chaque fois ». La politique `--restart always` relance un conteneur dès qu'il s'arrête, `imagePullPolicy: Always` revérifie l'image, `if: always()` lance une étape même après un échec.

## Analogie

Une veilleuse qu'on rallume toujours.

## En pratique

```bash
docker run -d --restart always nginx
```

## Pièges courants

- Relancer sans fin ne répare rien : une boucle de crashs reste un bug.
- Elle convient mal à une tâche qui doit se terminer.

## À retenir

- Toujours relancé.
- Pour les services.
