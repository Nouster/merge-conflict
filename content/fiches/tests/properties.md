---
mot: PROPERTIES
titre: Fichiers et propriétés de configuration
niveau: 3
voir_aussi: [CONFIG, ENV, FILE, PROFILE]
docs:
  - titre: JUnit – Configuration Parameters
    url: https://docs.junit.org/current/user-guide/#running-tests-config-params
defis:
  - affirmation: "Le fichier `junit-platform.properties` permet de régler JUnit."
    reponse: vrai
    explication: "Il se place dans le classpath de test."
    phrase: "`junit-platform.properties` règle JUnit."
  - affirmation: "Un fichier placé hors du classpath de test provoque toujours une erreur."
    reponse: faux
    explication: "Il est ignoré en silence."
    phrase: "Placer le fichier hors du classpath de test : il est ignoré sans erreur."
---

## Définition

Des propriétés sont des **paires clé et valeur qui règlent un programme sans le recompiler**. JUnit lit par exemple `junit-platform.properties` à la racine du classpath de test.

## Analogie

Les réglages d'un four : la recette ne change pas, seuls les boutons bougent.

## En pratique

```properties
# src/test/resources/junit-platform.properties
junit.jupiter.execution.parallel.enabled=true
junit.jupiter.execution.parallel.mode.default=concurrent
junit.jupiter.testinstance.lifecycle.default=per_class
```

## Pièges courants

- Placer le fichier hors du classpath de test : il est ignoré sans erreur.
- Commettre des mots de passe dans un fichier de propriétés.

## À retenir

- Une propriété est une paire clé et valeur.
- `junit-platform.properties` règle JUnit.
