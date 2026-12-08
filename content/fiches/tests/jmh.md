---
mot: JMH
titre: JMH
niveau: 3
voir_aussi: [CHARGE, JUNIT, MUTATION]
docs:
  - titre: OpenJDK – JMH
    url: https://github.com/openjdk/jmh
defis:
  - affirmation: "`System.nanoTime()` dans un `main` donne une mesure fiable."
    reponse: faux
    explication: "On mesure le JIT qui chauffe."
    phrase: "Chronométrer avec `System.nanoTime()` dans un `main` : on mesure le JIT qui chauffe."
  - affirmation: "Si le résultat calculé n'est pas utilisé, la JVM peut supprimer le code mesuré."
    reponse: vrai
    explication: "La mesure tombe à zéro."
    phrase: "Ne pas utiliser le résultat calculé : la JVM peut supprimer le code, et la mesure tombe à zéro."
---

## Définition

**JMH** (*Java Microbenchmark Harness*) mesure la **performance** d'un petit bout de code Java. Il fait chauffer la JVM avant de mesurer (`@Warmup`), répète les mesures et évite que le compilateur supprime le code testé.

## Analogie

Chronométrer un coureur : on attend qu'il soit échauffé et on fait plusieurs tours, sinon on mesure son démarrage, pas sa vitesse.

## En pratique

```bash
# Créer un projet de benchmarks à partir de l'archétype officiel, puis le lancer
mvn archetype:generate -DarchetypeGroupId=org.openjdk.jmh \
    -DarchetypeArtifactId=jmh-java-benchmark-archetype \
    -DgroupId=fr.exemple -DartifactId=bench -DinteractiveMode=false
cd bench && mvn package && java -jar target/benchmarks.jar
```

## Pièges courants

- Chronométrer avec `System.nanoTime()` dans un `main` : on mesure le JIT qui chauffe.
- Ne pas utiliser le résultat calculé : la JVM peut supprimer le code, et la mesure tombe à zéro.

## À retenir

- Mesure fiable de la performance d'un bout de Java.
- Échauffement, répétitions, résultat consommé.
