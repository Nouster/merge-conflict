---
mot: CRAC
titre: "CRaC"
niveau: 3
voir_aussi: ["ONCLASS", "SCHEDULER"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "CRaC restaure une application déjà démarrée depuis un point de contrôle."
    reponse: vrai
    explication: "L'état de la JVM est sauvegardé puis rechargé."
    phrase: "Snapshot d'une JVM démarrée"
  - affirmation: "CRaC recompile l'application à chaque démarrage."
    reponse: faux
    explication: "Il sauvegarde l'état d'une application démarrée."
    phrase: "Le confondre avec une recompilation : CRaC restaure un processus déjà démarré."
---

## Définition

Project CRaC : **point de contrôle** de la JVM qui sauvegarde une application démarrée pour la restaurer vite.

## Analogie

Comme sauvegarder une partie de jeu pour la reprendre exactement au même endroit.

## En pratique

```bash
java -XX:CRaCCheckpointTo=/tmp/cp -jar app.jar # sauvegarde l'état
java -XX:CRaCRestoreFrom=/tmp/cp # restauration rapide
```

## Pièges courants

- Le confondre avec une recompilation : CRaC restaure un processus déjà démarré.
- Garder fichiers et connexions ouverts : il faut les fermer avant le point de reprise.

## À retenir

- Snapshot d'une JVM démarrée
- Démarrage quasi instantané
