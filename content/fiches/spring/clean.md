---
mot: CLEAN
titre: "Clean (Maven)"
niveau: 1
voir_aussi: ["ROOT", "ARGS"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "mvn clean supprime le dossier target."
    reponse: vrai
    explication: "Il efface les artefacts des builds précédents."
    phrase: "Repart d'un dossier vide"
  - affirmation: "mvn clean supprime le fichier pom.xml."
    reponse: faux
    explication: "Le pom.xml est une source et reste en place."
    phrase: "clean corrige le code source."
---

## Définition

**Clean** supprime les fichiers générés par les builds précédents, souvent le dossier `target`.

## Analogie

Comme vider la poubelle avant de recommencer une recette.

## En pratique

```bash
# supprime target/ puis reconstruit le projet
mvn clean package
```

## Pièges courants

- clean corrige le code source.
- clean supprime les fichiers sources.

## À retenir

- Repart d'un dossier vide
- Souvent suivi de package ou install
