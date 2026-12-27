---
mot: PROMOTE
titre: "Promotion"
niveau: 2
voir_aussi: [DAEMON, HEALTH, NGINX]
docs:
  - titre: "12factor.net – Promotion"
    url: https://12factor.net/build-release-run
defis:
  - affirmation: "On promeut l'artefact testé, sans le reconstruire."
    reponse: vrai
    explication: "**Promouvoir**, c'est faire avancer un artefact déjà testé vers l'environnement suivant."
    phrase: "Même artefact."
  - affirmation: "Reconstruire pour la prod donne à coup sûr le même artefact."
    reponse: faux
    explication: "Promouvoir sans trace empêche de savoir ce qui tourne."
    phrase: "Reconstruire n'est pas promouvoir : le résultat peut différer."
---

## Définition

**Promouvoir**, c'est faire avancer un artefact déjà testé vers l'environnement suivant.

## Analogie

La même pièce qui passe de l'atelier à la vitrine.

## En pratique

```bash
docker tag app:1.4-rc app:1.4
docker push app:1.4
```

## Pièges courants

- Reconstruire n'est pas promouvoir : le résultat peut différer.
- Promouvoir sans trace empêche de savoir ce qui tourne.

## À retenir

- Même artefact.
- D'un environnement à l'autre.
