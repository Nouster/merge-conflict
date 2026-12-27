---
mot: DEBIAN
titre: "Debian"
niveau: 2
voir_aussi: [CHOWN, RECIPE, CMD]
docs:
  - titre: "www.debian.org – Debian"
    url: https://www.debian.org/doc/
defis:
  - affirmation: "Debian sert de base à de nombreuses images officielles."
    reponse: vrai
    explication: "**Debian** est une distribution Linux stable, base de nombreuses images officielles."
    phrase: "Distribution stable."
  - affirmation: "Une image Debian se met à jour toute seule."
    reponse: faux
    explication: "Ses paquets sont parfois plus anciens qu'ailleurs."
    phrase: "Stable ne veut pas dire sans mise à jour : il faut reconstruire les images."
---

## Définition

**Debian** est une distribution Linux stable, base de nombreuses images officielles.

## Analogie

Des fondations solides sur lesquelles on bâtit.

## En pratique

```dockerfile
FROM debian:bookworm-slim
RUN apt-get update
```

## Pièges courants

- Stable ne veut pas dire sans mise à jour : il faut reconstruire les images.
- Ses paquets sont parfois plus anciens qu'ailleurs.

## À retenir

- Distribution stable.
- Variante slim.
