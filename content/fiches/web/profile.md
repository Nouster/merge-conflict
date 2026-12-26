---
mot: PROFILE
titre: "Profile"
niveau: 2
voir_aussi: [CONFIG, GUIDE]
docs:
  - titre: "Spring Boot"
    url: https://spring.io/projects/spring-boot
defis:
  - affirmation: "Un profil Spring Boot n'est chargé que s'il est activé au démarrage."
    reponse: vrai
    explication: "Sans activation, les réglages propres au profil sont ignorés."
    phrase: "Oublier d'activer le profil : l'application démarre avec les réglages par défaut."
  - affirmation: "Mettre un secret dans un profil de développement le rend invisible dans l'historique Git."
    reponse: faux
    explication: "Un fichier commité reste dans l'historique du dépôt, même après suppression."
    phrase: "Committer un profil avec des secrets expose ces secrets à tout l'historique Git."
---

## Définition

Un **profil** regroupe des réglages propres à un environnement (développement, test, production). Il n'est chargé que s'il est activé.

## Analogie

Un jeu de clés différent pour le bureau, la maison et la voiture : on prend celui de l'endroit où l'on se trouve.

## En pratique

```bash
java -jar app.jar --spring.profiles.active=dev
java -jar app.jar --spring.profiles.active=prod
```

## Pièges courants

- Oublier d'activer le profil : l'application démarre avec les réglages par défaut.
- Committer un profil avec des secrets expose ces secrets à tout l'historique Git.

## À retenir

- Profil = réglages groupés par environnement.
- Activé au démarrage, par un paramètre ou une variable d'environnement.
