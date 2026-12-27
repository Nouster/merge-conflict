---
mot: CHOWN
titre: "chown"
niveau: 2
voir_aussi: [EXPOSE, ADD, HEALTHCHECK]
docs:
  - titre: "Docker Docs – chown"
    url: https://docs.docker.com/reference/dockerfile/
defis:
  - affirmation: "`COPY --chown` fixe le propriétaire sans couche de plus."
    reponse: vrai
    explication: "On s'en sert pour l'utilisateur non root."
    phrase: "Change le propriétaire."
  - affirmation: "Un `chown` séparé n'alourdit jamais l'image."
    reponse: faux
    explication: "Oublier les droits empêche l'application d'écrire."
    phrase: "Un `chown` dans un `RUN` séparé n'est pas gratuit : il double les fichiers dans l'image."
---

## Définition

**chown** change le propriétaire et le groupe d'un fichier. On s'en sert pour l'utilisateur non root.

## Analogie

Changer le nom sur la boîte aux lettres.

## En pratique

```dockerfile
FROM alpine:3.20
RUN adduser -D app
COPY --chown=app . /srv
```

## Pièges courants

- Un `chown` dans un `RUN` séparé n'est pas gratuit : il double les fichiers dans l'image.
- Oublier les droits empêche l'application d'écrire.

## À retenir

- Change le propriétaire.
- Préférer `COPY --chown`.
