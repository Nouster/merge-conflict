---
mot: INJECT
titre: "Injection de secret"
niveau: 2
voir_aussi: [MASKED, CERT, STATEFUL]
docs:
  - titre: "Docker Docs – Injection de secret"
    url: https://docs.docker.com/build/building/secrets/
defis:
  - affirmation: "Un secret se fournit à l'exécution."
    reponse: vrai
    explication: "**Injecter** un secret, c'est le fournir au programme à l'exécution, sans le stocker dans l'image."
    phrase: "À l'exécution."
  - affirmation: "Un secret passé en `ARG` disparaît de l'image."
    reponse: faux
    explication: "Un `ARG` de build peut rester dans l'historique de l'image."
    phrase: "Une variable d'environnement reste lisible par qui inspecte le conteneur."
---

## Définition

**Injecter** un secret, c'est le fournir au programme à l'exécution, sans le stocker dans l'image.

## Analogie

Donner la clé à l'arrivée, pas la coller sur la porte.

## En pratique

```bash
docker run -e API_KEY="$API_KEY" app:1.4
```

## Pièges courants

- Une variable d'environnement reste lisible par qui inspecte le conteneur.
- Un `ARG` de build peut rester dans l'historique de l'image.

## À retenir

- À l'exécution.
- Jamais dans l'image.
