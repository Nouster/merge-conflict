---
mot: SETUP
titre: "Setup"
niveau: 1
voir_aussi: ["PARENT", "GRADLE"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Le Spring Initializr génère la structure d'un projet prêt à démarrer."
    reponse: vrai
    explication: "Il crée l'arborescence et les dépendances de départ."
    phrase: "Le setup prépare le terrain"
  - affirmation: "Le setup est une étape de production qui n'existe qu'en ligne."
    reponse: faux
    explication: "Le setup est une préparation locale faite avant le développement."
    phrase: "Le setup prépare le terrain"
---

## Définition

Mise en place **initiale** d'un projet : outils, dépendances et structure, avant le premier développement.

## Analogie

Comme préparer le plan de travail avant de commencer à cuisiner.

## En pratique

```bash
# génère un projet Maven minimal
mvn archetype:generate -DgroupId=com.demo
```

## Pièges courants

- Le garder dans sa tête : sans README, le suivant ne sait pas lancer le projet.
- Croire un projet généré déjà prêt : il faut encore régler la base et les secrets.

## À retenir

- Le setup prépare le terrain
- Un générateur évite les oublis
