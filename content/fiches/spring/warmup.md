---
mot: WARMUP
titre: "Warm-up JVM"
niveau: 3
voir_aussi: ["LEAK", "LOADER"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Les premières requêtes d'une JVM sont souvent plus lentes."
    reponse: vrai
    explication: "Le JIT n'a pas encore optimisé le code."
    phrase: "Le JIT compile le code fréquent au fil de l'exécution"
  - affirmation: "La JVM est aussi rapide dès la première requête."
    reponse: faux
    explication: "Elle compile les méthodes fréquentes au fil de l'exécution."
    phrase: "Le JIT compile le code fréquent au fil de l'exécution"
---

## Définition

Phase où la JVM **compile** à la volée les méthodes les plus appelées : les premières requêtes sont plus lentes, le temps que le code soit optimisé.

## Analogie

Un moteur froid qui tousse avant de tourner rond.

## En pratique

```bash
# lance l'application et observe les premières compilations
java -XX:+PrintCompilation -jar app.jar
```

## Pièges courants

- Prendre les premières requêtes lentes pour un bug : la JVM n'a pas encore optimisé le code.
- Envoyer tout le trafic dès le démarrage : mieux vaut monter peu à peu.

## À retenir

- Le JIT compile le code fréquent au fil de l'exécution
- Prévoir un préchauffage avant la mise en charge
