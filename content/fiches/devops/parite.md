---
mot: PARITE
titre: Parité dev/prod (facteur X)
niveau: 2
voir_aussi: [DEV, PREPROD, PRODUCTION]
docs:
  - titre: The Twelve-Factor App – X. Parité dev/prod
    url: https://12factor.net/fr/dev-prod-parity
defis:
  - affirmation: "Utiliser H2 en local et PostgreSQL en prod ne pose jamais de problème."
    reponse: faux
    explication: "Les deux bases n'ont pas le même SQL."
    phrase: "Utiliser H2 en local et PostgreSQL en prod : le SQL n'est pas le même."
  - affirmation: "Testcontainers ou Compose aident à lancer en local la même base qu'en prod."
    reponse: vrai
    explication: "On réduit l'écart."
    phrase: "Lancer en local la même base qu'en prod réduit l'écart."
---

## Définition

La **parité dev/prod** demande de garder les environnements **aussi semblables que possible** : mêmes services, mêmes versions, livraisons fréquentes, mêmes personnes qui codent et déploient.

## Analogie

S'entraîner sur le même terrain que celui du match.

## En pratique

```yaml
# compose.yaml : la même base qu'en prod, en local
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: dev
```

## Pièges courants

- Utiliser H2 en local et PostgreSQL en prod : le SQL n'est pas le même.
- Laisser des semaines entre le code écrit et sa mise en prod.

## À retenir

- Garder les environnements aussi semblables que possible.
- Lancer en local la même base qu'en prod réduit l'écart.
