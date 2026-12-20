---
mot: INITIALIZR
titre: Initializr
niveau: 1
voir_aussi: [STARTER, MAVEN, ARTEFACT, GROUPID]
docs:
  - titre: Spring Initializr
    url: https://start.spring.io
defis:
  - affirmation: "Initializr est un logiciel à installer sur son poste."
    reponse: faux
    explication: "C'est un site : on coche, on télécharge un zip."
    phrase: "Croire qu'il faut l'installer : il suffit d'un navigateur (ou de l'assistant de son IDE)."
  - affirmation: "Initializr demande le groupId, l'artefact et les dépendances voulues."
    reponse: vrai
    explication: "Ces choix remplissent le `pom.xml` généré."
    phrase: "Un site pour partir d'un projet propre en une minute."
---

## Définition

**Initializr** est le site `start.spring.io` qui **génère un projet Spring Boot prêt à ouvrir** : on choisit l'outil de build, la version de Java et les dépendances, puis on télécharge l'archive.

## Analogie

Un formulaire de commande de maison préfabriquée : on coche les pièces, on reçoit les plans et les murs montés.

## En pratique

```text
start.spring.io
  Project : Maven   Language : Java
  Group : com.exemple   Artifact : demo
  Dependencies : Spring Web
  -> Generate : demo.zip
```

## Pièges courants

- Croire qu'il faut l'installer : il suffit d'un navigateur (ou de l'assistant de son IDE).
- Oublier la dépendance Web dans le formulaire : le projet démarre mais ne répond à aucune URL.

## À retenir

- Un site pour partir d'un projet propre en une minute.
- Les choix faits ici se retrouvent dans le `pom.xml`.
