---
mot: ARTEFACT
titre: Artefact
niveau: 1
voir_aussi: [GROUPID, MAVEN, INITIALIZR]
docs:
  - titre: Apache Maven – Naming conventions
    url: https://maven.apache.org/guides/mini/guide-naming-conventions.html
defis:
  - affirmation: "L'artefact est le nom de l'organisation qui publie le projet."
    reponse: faux
    explication: "C'est le groupId qui nomme l'organisation."
    phrase: "Confondre l'artefact avec le groupId : le premier nomme le projet, le second son organisation."
  - affirmation: "`demo` dans `demo-0.0.1.jar` est le nom de l'artefact."
    reponse: vrai
    explication: "Il nomme le livrable construit."
    phrase: "Artefact = nom du livrable, une fois construit."
---

## Définition

Un **artefact** est le **livrable produit par le build**, par exemple un fichier `.jar`. Son nom est aussi celui du projet dans le `pom.xml`, associé au groupId et à la version.

## Analogie

Le nom du modèle sur une boîte de montage : la marque (groupId) dit qui l'a fait, le modèle dit lequel c'est.

## En pratique

```xml
<groupId>com.exemple</groupId>
<artifactId>demo</artifactId>      <!-- donne demo-0.0.1.jar -->
<version>0.0.1</version>
```

## Pièges courants

- Confondre l'artefact avec le groupId : le premier nomme le projet, le second son organisation.
- Changer son nom après coup : le jar produit et les références des autres projets changent aussi.

## À retenir

- Artefact = nom du livrable, une fois construit.
- Avec groupId et version, il identifie une bibliothèque.
