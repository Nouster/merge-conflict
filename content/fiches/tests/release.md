---
mot: RELEASE
titre: "Release"
niveau: 3
voir_aussi: [TAG, MAVEN, PIPELINE, BETA]
docs:
  - titre: "Maven Release Plugin"
    url: https://maven.apache.org/maven-release/maven-release-plugin/
defis:
  - affirmation: "Une release se corrige en publiant la version suivante."
    reponse: vrai
    explication: "On ne réécrit pas une version publiée."
    phrase: "On corrige une release en publiant la suivante."
  - affirmation: "On peut remplacer le contenu d'une version déjà sortie."
    reponse: faux
    explication: "Un numéro doit toujours désigner le même contenu."
    phrase: "Republier un numéro de version déjà sorti avec un contenu différent."
---

## Définition

Une **release** est une **version figée et publiée** que d'autres peuvent installer. Elle se fabrique par une procédure répétable : tests, numéro de version, tag, publication.

## Analogie

L'édition imprimée d'un livre : une fois distribuée, on ne corrige plus ses pages, on publie une nouvelle édition.

## En pratique

```bash
# prépare : vérifie, lance les tests, pose le tag
mvn release:prepare
# publie la version taguée
mvn release:perform
# compile contre l'API de Java 17
javac --release 17 App.java
```

## Pièges courants

- Republier un numéro de version déjà sorti avec un contenu différent.
- Publier depuis son poste un code qui n'est pas passé par l'intégration continue.

## À retenir

- Une release est identifiée par un numéro unique et un tag.
- On corrige une release en publiant la suivante.
