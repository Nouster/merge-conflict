---
mot: EPHEMERAL
titre: "Éphémère"
niveau: 2
voir_aussi: [STDOUT, PREFIX, ENDPOINT]
docs:
  - titre: "12factor.net – Éphémère"
    url: https://12factor.net/processes
defis:
  - affirmation: "Un conteneur éphémère garde son état ailleurs."
    reponse: vrai
    explication: "Son état vit ailleurs."
    phrase: "Jetable et remplaçable."
  - affirmation: "Les fichiers d'un conteneur supprimé sont conservés."
    reponse: faux
    explication: "Se connecter pour réparer à la main sera perdu."
    phrase: "Les fichiers écrits dans le conteneur ne survivent pas à sa suppression."
---

## Définition

Un composant **éphémère** peut être détruit et recréé sans perte. Son état vit ailleurs.

## Analogie

Un gobelet jetable, pas la carafe.

## En pratique

```bash
docker run --rm alpine:3.20 echo ok   # supprimé après usage
```

## Pièges courants

- Les fichiers écrits dans le conteneur ne survivent pas à sa suppression.
- Se connecter pour réparer à la main sera perdu.

## À retenir

- Jetable et remplaçable.
- L'état est ailleurs.
