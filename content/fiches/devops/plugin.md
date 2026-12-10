---
mot: PLUGIN
titre: Plugin Maven
niveau: 1
voir_aussi: [PHASE, POM, MAVEN]
docs:
  - titre: Maven – Available Plugins
    url: https://maven.apache.org/plugins/index.html
defis:
  - affirmation: "Maven compile le code tout seul, sans plugin."
    reponse: faux
    explication: "Même la compilation passe par maven-compiler-plugin."
    phrase: "Chaque tâche de Maven, même la compilation, passe par un plugin."
  - affirmation: "Surefire lance les tests unitaires pendant la phase `test`."
    reponse: vrai
    explication: "C'est le plugin de test par défaut."
    phrase: "Surefire lance les tests unitaires pendant la phase `test`."
---

## Définition

Un **plugin** fait le vrai travail de Maven : chaque phase appelle des plugins. `maven-compiler-plugin` compile, `maven-surefire-plugin` lance les tests, `maven-jar-plugin` construit le `.jar`.

## Analogie

Les appareils d'une cuisine : le chef organise, le four cuit, le mixeur mixe.

## En pratique

```bash
mvn help:describe -Dplugin=surefire     # ce que sait faire surefire
mvn dependency:tree                     # un plugin appelé directement
```

## Pièges courants

- Ne pas fixer la version d'un plugin : le build change quand Maven change.
- Chercher la cause d'un échec dans Maven au lieu du plugin qui l'a levé.

## À retenir

- Chaque tâche de Maven, même la compilation, passe par un plugin.
- Surefire lance les tests unitaires pendant la phase `test`.
