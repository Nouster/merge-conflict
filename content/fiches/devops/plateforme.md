---
mot: PLATEFORME
titre: Plateforme (architecture)
niveau: 2
voir_aussi: [IMAGE, DOCKERFILE, REGISTRE]
docs:
  - titre: Docker Docs – Multi-platform builds
    url: https://docs.docker.com/build/building/multi-platform/
defis:
  - affirmation: "Une image construite sur un Mac M1 tourne partout."
    reponse: faux
    explication: "Elle vise ARM, pas x86."
    phrase: "Une image construite sur Mac M1 vise ARM, pas x86."
  - affirmation: "`docker buildx` peut produire plusieurs plateformes en une commande."
    reponse: vrai
    explication: "Le registre sert la bonne."
    phrase: "`docker buildx` peut produire plusieurs plateformes en une commande."
---

## Définition

La **plateforme** dit pour quel **processeur et système** une image est construite : `linux/amd64` (x86) ou `linux/arm64` (Mac M1, certains serveurs). Une image d'une plateforme ne tourne pas sur une autre.

## Analogie

Une prise électrique anglaise : elle ne rentre pas dans une prise française.

## En pratique

```bash
docker buildx build --platform linux/amd64,linux/arm64 -t ghcr.io/acme/boutique:1.4.0 --push .
```

## Pièges courants

- Construire sur Mac M1 et déployer sur un serveur x86 sans préciser la plateforme.
- Lire « exec format error » sans penser à l'architecture.

## À retenir

- Une image construite sur Mac M1 vise ARM, pas x86.
- `docker buildx` peut produire plusieurs plateformes en une commande.
