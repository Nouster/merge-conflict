---
mot: ALPINE
titre: Alpine Linux
niveau: 2
voir_aussi: [DISTROLESS, IMAGE, COUCHE]
docs:
  - titre: Alpine Linux – About
    url: https://www.alpinelinux.org/about/
defis:
  - affirmation: "Alpine utilise la même bibliothèque C que Debian."
    reponse: faux
    explication: "Elle utilise musl, pas glibc."
    phrase: "Elle utilise musl, pas glibc."
  - affirmation: "Une image Alpine de base pèse environ 5 Mo."
    reponse: vrai
    explication: "C'est sa force."
    phrase: "Une image Alpine de base pèse environ 5 Mo."
---

## Définition

**Alpine** est une distribution Linux **très légère** (environ 5 Mo), base fréquente des images de conteneurs. Elle utilise `apk` comme gestionnaire de paquets et `musl` comme bibliothèque C.

## Analogie

Un sac à dos de randonnée : juste l'essentiel, on ajoute ce qui manque.

## En pratique

```dockerfile
FROM alpine:3.20
RUN apk add --no-cache curl
CMD ["curl", "--version"]
```

## Pièges courants

- Utiliser `apt-get` sur Alpine : son gestionnaire est `apk`.
- Oublier que certains programmes compilés pour glibc n'y tournent pas.

## À retenir

- Une image Alpine de base pèse environ 5 Mo.
- Elle utilise musl, pas glibc.
