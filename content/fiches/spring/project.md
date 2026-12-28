---
mot: PROJECT
titre: "Projet"
niveau: 1
voir_aussi: ["INSTALL", "LIBRARY"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un projet Maven est décrit par un POM regroupant ses dépendances."
    reponse: vrai
    explication: "Le POM liste les dépendances du projet."
    phrase: "Un projet regroupe les fichiers"
  - affirmation: "Un projet Maven ne peut contenir aucune dépendance."
    reponse: faux
    explication: "Les dépendances sont justement déclarées dans le projet."
    phrase: "Croire qu'un projet est un seul fichier : il a aussi ses réglages et ses dépendances."
---

## Définition

Ensemble de fichiers, de **dépendances** et de réglages qui forment une application.

## Analogie

Comme un dossier de chantier qui regroupe plans, devis et matériel.

## En pratique

```bash
unzip demo.zip -d demo # projet généré à décompresser
```

## Pièges courants

- Croire qu'un projet est un seul fichier : il a aussi ses réglages et ses dépendances.
- Garder des réglages sur son poste seulement : personne d'autre ne peut le construire.

## À retenir

- Un projet regroupe les fichiers
- Le POM le décrit
