---
mot: JMH
titre: "JMH"
niveau: 3
voir_aussi: ["TASK", "EMIT"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "JMH évite que le JIT supprime le code mesuré."
    reponse: vrai
    explication: "Blackhole consomme le résultat."
    phrase: "Microbenchmarks fiables"
  - affirmation: "Un System.nanoTime suffit toujours pour mesurer du Java."
    reponse: faux
    explication: "Le JIT peut fausser la mesure."
    phrase: "Mesurer avec un simple `System.nanoTime()` : la chauffe de la JVM fausse le résultat."
---

## Définition

Harnais de **microbenchmarks** Java qui évite les pièges de mesure, comme l'optimisation du JIT.

## Analogie

Comme un chronomètre étalonné qui évite de mesurer le bruit de la pièce.

## En Java

```java
@Benchmark
public long mesurer(Blackhole bh) {
    return bh.consume(42L);
}
```

## Pièges courants

- Mesurer avec un simple `System.nanoTime()` : la chauffe de la JVM fausse le résultat.
- Ne pas utiliser le résultat calculé : le JIT peut supprimer le code mesuré.

## À retenir

- Microbenchmarks fiables
- Blackhole empêche l'optimisation
