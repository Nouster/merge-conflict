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
    phrase: "Croire que `clean` touche au code source : il ne supprime que `target`."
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

- Croire que `clean` touche au code source : il ne supprime que `target`.
- Le lancer à chaque fois par réflexe : tout est recompilé, le build est plus long.

## À retenir

- Repart d'un dossier vide
- Souvent suivi de package ou install
