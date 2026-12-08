---
mot: MAVEN
titre: Maven
niveau: 2
voir_aussi: [BUILD, ARTEFACT, VERSION]
docs:
  - titre: Apache Maven – Introduction to the Build Lifecycle
    url: https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
defis:
  - affirmation: "Ne pas fixer les versions des plugins Maven garde le build stable."
    reponse: faux
    explication: "Le build change tout seul."
    phrase: "Ne pas fixer les versions des plugins : le build change tout seul."
  - affirmation: "Le wrapper `mvnw` fixe la version de Maven."
    reponse: vrai
    explication: "Tout le monde build avec la même."
    phrase: "Le wrapper `mvnw` fixe la version de Maven."
---

## Définition

**Maven** est l'outil de build le plus répandu en Java. Le fichier `pom.xml` déclare le projet, ses **dépendances** (téléchargées depuis Maven Central) et ses plugins. Le **cycle de vie** enchaîne des phases : `compile`, `test`, `package`, `verify`, `install`, `deploy` ; lancer une phase exécute toutes celles d'avant.

## Analogie

Une liste de courses qui se fait toute seule : on écrit « farine 1 kg, version bio », et quelqu'un va la chercher, avec tout ce dont la farine a besoin.

## En pratique

```bash
mvn -B verify                    # compile, teste, package, vérifie
mvn dependency:tree              # d'où vient chaque dépendance
mvn -B -DskipTests package       # à éviter en CI
./mvnw -B verify                 # wrapper : la bonne version de Maven pour tout le monde
```

## Pièges courants

- Ne pas fixer les versions des plugins : le build change tout seul.
- Ignorer les conflits de versions de dépendances.
- Sauter les tests en CI.

## À retenir

- `pom.xml` : projet, dépendances, plugins.
- Phases enchaînées : `verify` fait tout.
- Le wrapper `mvnw` fixe la version de Maven.
