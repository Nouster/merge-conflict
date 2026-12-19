---
mot: MAVEN
titre: Maven
niveau: 1
voir_aussi: [STARTER, ARTEFACT, GROUPID]
docs:
  - titre: Apache Maven – Getting Started
    url: https://maven.apache.org/guides/getting-started/
defis:
  - affirmation: "Maven est un éditeur de code."
    reponse: faux
    explication: "C'est un outil de build : il compile et télécharge les dépendances."
    phrase: "Le prendre pour un éditeur ou un IDE : il ne sert qu'à construire."
  - affirmation: "Maven lit le `pom.xml` pour savoir quoi télécharger."
    reponse: vrai
    explication: "Ce fichier liste le projet et ses dépendances."
    phrase: "Un `pom.xml`, une commande de build."
---

## Définition

**Maven** est un **outil de build** : il lit le fichier `pom.xml`, télécharge les dépendances, compile et emballe le projet en `.jar`.

## Analogie

Un régisseur de chantier : tu lui donnes la liste des matériaux, il commande, assemble et livre.

## En pratique

```bash
./mvnw clean package    # compile, teste, produit le jar
```

## Pièges courants

- Le prendre pour un éditeur ou un IDE : il ne sert qu'à construire.
- Modifier le `pom.xml` sans relancer le build : rien ne change tant qu'on ne reconstruit pas.

## À retenir

- Un `pom.xml`, une commande de build.
- Gradle est l'alternative la plus courante.
