---
mot: JIB
titre: Jib
niveau: 3
voir_aussi: [LAYER, BUILDPACK, DOCKERFILE]
docs:
  - titre: Google Jib – Documentation
    url: https://github.com/GoogleContainerTools/jib
defis:
  - affirmation: "Jib a besoin d'un démon Docker en marche."
    reponse: faux
    explication: "Il construit l'image sans démon Docker."
    phrase: "Oublier de configurer l'authentification au registre : le push échoue."
  - affirmation: "Jib range automatiquement dépendances et classes dans des couches séparées."
    reponse: vrai
    explication: "Les reconstructions sont rapides."
    phrase: "Sans démon Docker, sans Dockerfile."
---

## Définition

**Jib** est un **plugin de Google** (Maven ou Gradle) qui **construit et pousse une image sans démon Docker ni Dockerfile**. Il range automatiquement dépendances, ressources et classes en couches séparées.

## Analogie

Un livreur qui dépose le colis directement chez le destinataire, sans passer par l'entrepôt.

## En pratique

```bash
./mvnw compile jib:build -Dimage=registre.exemple/boutique:1.0   # pousse l'image
```

## Pièges courants

- Oublier de configurer l'authentification au registre : le push échoue.
- Croire qu'il faut un Dockerfile : Jib n'en lit pas.

## À retenir

- Sans démon Docker, sans Dockerfile.
- Couches automatiques.
