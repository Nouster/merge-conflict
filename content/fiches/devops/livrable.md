---
mot: LIVRABLE
titre: Livrable
niveau: 1
voir_aussi: [BUILD, ARTEFACT, JAR]
docs:
  - titre: Maven – Introduction to the Build Lifecycle
    url: https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
defis:
  - affirmation: "On reconstruit le livrable pour chaque environnement."
    reponse: faux
    explication: "On le construit une seule fois."
    phrase: "On le construit une seule fois, puis on déploie le même partout."
  - affirmation: "Le livrable porte un numéro de version."
    reponse: vrai
    explication: "On sait ainsi ce qui tourne."
    phrase: "Le livrable porte un numéro de version."
---

## Définition

Le **livrable** est ce que le build **produit pour être déployé** : un `.jar`, une archive, une image de conteneur. C'est lui, et rien d'autre, qui part en recette puis en production.

## Analogie

Le colis scellé qui part de l'entrepôt : on ne le rouvre pas en chemin.

## En pratique

```bash
mvn -B package
ls target/*.jar      # le livrable : target/boutique-1.4.0.jar
```

## Pièges courants

- Reconstruire pour la prod : on livre alors autre chose que ce qui a été testé.
- Livrer sans numéro de version : impossible de savoir ce qui tourne.

## À retenir

- On le construit une seule fois, puis on déploie le même partout.
- Le livrable porte un numéro de version.
