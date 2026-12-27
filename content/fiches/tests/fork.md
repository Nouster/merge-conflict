---
mot: FORK
titre: "Fork de JVM de test"
niveau: 3
voir_aussi: [FORKS, POOL, ISOLATE, STATIC]
docs:
  - titre: "Maven Surefire – Fork options"
    url: https://maven.apache.org/surefire/maven-surefire-plugin/examples/fork-options-and-parallel-execution.html
defis:
  - affirmation: "Deux forks ne partagent pas leurs champs statiques."
    reponse: vrai
    explication: "Chacun a sa propre JVM."
    phrase: "Un fork possède ses propres champs statiques."
  - affirmation: "Un fork suffit à isoler la base de données entre tests."
    reponse: faux
    explication: "La base reste une ressource externe partagée."
    phrase: "Croire qu'un fork isole la base de données, les fichiers ou les ports partagés."
---

## Définition

Un fork est **une JVM séparée lancée par l'outil de build pour exécuter des tests**. Elle isole l'état statique et la mémoire, au prix d'un temps de démarrage.

## Analogie

Ouvrir une seconde cuisine : chacune a son plan de travail, mais le garde-manger reste commun.

## En pratique

```xml
<plugin>
  <artifactId>maven-surefire-plugin</artifactId>
  <configuration>
    <!-- quatre JVM en parallèle -->
    <forkCount>4</forkCount>
    <reuseForks>false</reuseForks>
  </configuration>
</plugin>
```

## Pièges courants

- Croire qu'un fork isole la base de données, les fichiers ou les ports partagés.
- Multiplier les forks sans limiter la mémoire : la machine d'intégration sature.

## À retenir

- Un fork possède ses propres champs statiques.
- `reuseForks=false` recrée une JVM pour chaque classe de test.
- Gradle utilise `maxParallelForks` et `forkEvery`.
