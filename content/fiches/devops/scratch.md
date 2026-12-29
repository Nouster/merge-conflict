---
mot: SCRATCH
titre: Image scratch
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Image scratch
  url: https://docs.docker.com/build/building/base-images/
defis:
- affirmation: Une image basée sur scratch ne contient que ce qu'on y copie.
  reponse: vrai
  explication: Idéale pour un binaire statique.
  phrase: Idéale pour un binaire statique
- affirmation: L'image scratch fournit un shell minimal pour déboguer.
  reponse: faux
  explication: Ses bibliothèques manquent et il ne démarre pas.
  phrase: 'Y copier un binaire lié dynamiquement : ses bibliothèques manquent et il ne démarre pas.'
---

## Définition

scratch est **l'image de base vide de Docker**. Elle donne des images minuscules qui n'embarquent que ce qu'on y copie.

## Analogie

Une valise vide, sans rien que ce qu'on a soi-même rangé.

## En pratique

```text
FROM golang AS build
COPY . /src
WORKDIR /src
RUN CGO_ENABLED=0 go build -o /app

FROM scratch   # image vide
COPY --from=build /app /app
ENTRYPOINT ["/app"]
```

## Pièges courants

- Y copier un binaire lié dynamiquement : ses bibliothèques manquent et il ne démarre pas.
- Oublier les certificats racine : les appels HTTPS du programme échouent.

## À retenir

- Idéale pour un binaire statique
- Tout ce qui manque doit être copié
