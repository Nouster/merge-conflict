---
mot: LIVRAISON
titre: Livraison
niveau: 3
voir_aussi: [FATJAR, DOCKERFILE, PROBE]
docs:
  - titre: Spring Boot – Deploying Spring Boot Applications
    url: https://docs.spring.io/spring-boot/how-to/deployment/index.html
defis:
  - affirmation: "Livrer une application Spring Boot exige un serveur d'applications installé."
    reponse: faux
    explication: "Un jar exécutable embarque le serveur."
    phrase: "Livrer sans sondes de santé : l'orchestrateur ne sait pas si l'application est prête."
  - affirmation: "On peut livrer un jar ou une image de conteneur."
    reponse: vrai
    explication: "Les deux sont des livrables courants."
    phrase: "Jar exécutable ou image de conteneur."
---

## Définition

La **livraison** est l'**étape où l'application part du build vers l'endroit où elle tourne** : sous forme de jar exécutable, ou d'image de conteneur déployée sur un orchestrateur. Boot embarque son serveur, ce qui simplifie le chemin.

## Analogie

Un colis expédié : il part du bureau et doit arriver prêt à servir.

## En pratique

```bash
./mvnw package                # le fat jar
./mvnw spring-boot:build-image   # ou l'image de conteneur
```

## Pièges courants

- Livrer sans sondes de santé : l'orchestrateur ne sait pas si l'application est prête.
- Livrer des secrets dans l'image : ils restent dans ses couches.

## À retenir

- Jar exécutable ou image de conteneur.
- Sondes et configuration à prévoir.
