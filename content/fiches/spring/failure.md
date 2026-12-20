---
mot: FAILURE
titre: Failure analyzer
niveau: 3
voir_aussi: [STARTUP, CLASSPATH, DEBUG]
docs:
  - titre: Spring Boot – Customizing the FailureAnalyzers
    url: https://docs.spring.io/spring-boot/how-to/application.html#howto.application.failure-analyzer
defis:
  - affirmation: "En cas d'échec au démarrage, Boot n'affiche que la pile d'erreur brute."
    reponse: faux
    explication: "Il affiche une description et une action à entreprendre."
    phrase: "Chercher dans la pile d'erreur au lieu de lire d'abord « Action »."
  - affirmation: "Un port déjà occupé produit un message « Description » puis « Action »."
    reponse: vrai
    explication: "Un analyseur d'échec le formule."
    phrase: "« Description » puis « Action »."
---

## Définition

Un **failure analyzer** **transforme une erreur de démarrage courante en message lisible** : « Description » (ce qui s'est passé) puis « Action » (quoi faire). Un port occupé ou un bean manquant en sont des exemples.

## Analogie

Un médecin qui traduit le jargon : le diagnostic, puis l'ordonnance.

## En pratique

```text
***************************
APPLICATION FAILED TO START
***************************
Description:
Web server failed to start. Port 8080 was already in use.
Action:
Identify and stop the process that's listening on port 8080 or configure this application to listen on another port.
```

## Pièges courants

- Chercher dans la pile d'erreur au lieu de lire d'abord « Action ».
- Écrire sa propre exception sans analyseur : un message obscur reste.

## À retenir

- « Description » puis « Action ».
- On peut ajouter ses propres analyseurs.
