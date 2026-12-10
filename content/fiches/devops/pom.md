---
mot: POM
titre: pom.xml
niveau: 1
voir_aussi: [MAVEN, VERSION, PLUGIN]
docs:
  - titre: Maven – Introduction to the POM
    url: https://maven.apache.org/guides/introduction/introduction-to-the-pom.html
defis:
  - affirmation: "Le `pom.xml` ne sert qu'à lister les dépendances."
    reponse: faux
    explication: "Il décrit aussi la version, les plugins, le packaging."
    phrase: "Le POM décrit le projet, ses dépendances et ses plugins."
  - affirmation: "Trois coordonnées identifient un projet : groupId, artifactId, version."
    reponse: vrai
    explication: "On les retrouve dans le nom du livrable."
    phrase: "Trois coordonnées identifient un projet : groupId, artifactId, version."
---

## Définition

Le **POM** (Project Object Model) est le fichier `pom.xml` d'un projet **Maven** : il décrit le projet (groupId, artifactId, version), ses **dépendances** et les plugins de son build.

## Analogie

La fiche d'identité du projet, avec la liste de ses courses.

## En pratique

```bash
mvn help:effective-pom      # affiche le POM complet, avec l'héritage
grep -m1 '<version>' pom.xml
```

## Pièges courants

- Copier des dépendances sans version : Maven refuse ou prend celle du parent.
- Oublier que le POM hérite souvent d'un parent qui fixe beaucoup de choses.

## À retenir

- Le POM décrit le projet, ses dépendances et ses plugins.
- Trois coordonnées identifient un projet : groupId, artifactId, version.
