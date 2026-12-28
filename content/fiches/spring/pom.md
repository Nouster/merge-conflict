---
mot: POM
titre: "POM"
niveau: 1
voir_aussi: ["PARENT", "GRADLE"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Le pom.xml déclare les dépendances d'un projet Maven."
    reponse: vrai
    explication: "C'est son rôle principal."
    phrase: "Le POM décrit le projet Maven"
  - affirmation: "Le pom.xml est produit automatiquement par le compilateur Java."
    reponse: faux
    explication: "Il est écrit par le développeur ou généré par un outil."
    phrase: "Croire qu'il est généré à la compilation : c'est toi qui l'écris."
---

## Définition

Fichier XML **racine** d'un projet Maven qui décrit ses coordonnées, ses dépendances et ses plugins.

## Analogie

Comme la fiche d'identité d'un projet, avec la liste de ce qu'il emporte.

## En pratique

```xml
<project>
  <!-- coordonnées du projet -->
  <groupId>com.exemple</groupId>
</project>
```

## Pièges courants

- Croire qu'il est généré à la compilation : c'est toi qui l'écris.
- Ajouter une bibliothèque sans la déclarer ici : le build ne la trouve pas.

## À retenir

- Le POM décrit le projet Maven
- Les dépendances s'y déclarent
