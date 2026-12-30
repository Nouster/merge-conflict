---
mot: PLATFORM
titre: "Plateforme d'image"
niveau: 2
voir_aussi: [CHMOD, MULTISTAGE, CHOWN]
docs:
  - titre: "Docker Docs – Plateforme d'image"
    url: https://docs.docker.com/build/building/multi-platform/
defis:
  - affirmation: "Une image vise un système et un processeur."
    reponse: vrai
    explication: "La **plateforme** d'une image indique le système et le processeur visés."
    phrase: "OS et processeur."
  - affirmation: "Toute image tourne sur toute architecture."
    reponse: faux
    explication: "Émuler une autre architecture ralentit beaucoup le build."
    phrase: "Une image n'est pas universelle : elle vise une architecture."
---

## Définition

La **plateforme** d'une image indique le système et le processeur visés.

## Analogie

La forme de la prise électrique.

## En pratique

```bash
docker build --platform linux/amd64 -t app:1.4 .
```

## Pièges courants

- Une image n'est pas universelle : elle vise une architecture.
- Émuler une autre architecture ralentit beaucoup le build.

## À retenir

- OS et processeur.
- Multi-arch possible.
