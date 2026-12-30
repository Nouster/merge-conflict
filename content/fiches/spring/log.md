---
mot: LOG
titre: "Log"
niveau: 1
voir_aussi: ["STATUS", "PROD"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Un log horodaté aide à reconstituer la suite d'événements d'un incident."
    reponse: vrai
    explication: "L'heure permet de classer les événements dans l'ordre."
    phrase: "Un log est horodaté"
  - affirmation: "Un log est une sauvegarde complète de la base de données."
    reponse: faux
    explication: "Un log trace des événements, il ne sauvegarde pas les données."
    phrase: "N'écrire que les erreurs : on ne sait plus ce qui s'est passé avant."
---

## Définition

Trace **horodatée** des événements d'un programme, lue pour diagnostiquer un problème.

## Analogie

Comme le journal de bord d'un bateau qui note chaque événement.

## En pratique

```text
2026-12-27 10:12:03 INFO  Démarrage de l'application en 2.3 s
```

## Pièges courants

- N'écrire que les erreurs : on ne sait plus ce qui s'est passé avant.
- Y écrire un mot de passe : il reste dans les fichiers.

## À retenir

- Un log est horodaté
- Les niveaux INFO et ERROR se filtrent
