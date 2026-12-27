---
mot: WARMUP
titre: Phase de chauffe d'un benchmark
niveau: 3
voir_aussi: [HOTSPOT, LATENCY, SAMPLE, MODE]
docs:
  - titre: JMH – OpenJDK
    url: https://github.com/openjdk/jmh
defis:
  - affirmation: "Les itérations de chauffe n'entrent pas dans le résultat."
    reponse: vrai
    explication: "JMH les écarte."
    phrase: "La chauffe n'entre pas dans le résultat."
  - affirmation: "Une chauffe longue suffit à corriger un benchmark mal écrit."
    reponse: faux
    explication: "La mesure reste faussée."
    phrase: "Croire qu'une chauffe longue corrige un benchmark mal écrit."
---

## Définition

La chauffe est **une série d'exécutions non mesurées qui précède la mesure**. Elle laisse le JIT compiler le code chaud avant de chronométrer.

## Analogie

Un coureur s'échauffe avant que le chronomètre ne démarre.

## En pratique

```text
import org.openjdk.jmh.annotations.Benchmark;
import org.openjdk.jmh.annotations.Measurement;
import org.openjdk.jmh.annotations.Warmup;

class ConcatBench {
    @Benchmark
    @Warmup(iterations = 5)      // chauffe, résultats écartés
    @Measurement(iterations = 5) // seules ces mesures comptent
    public String concat() {
        return "a".repeat(100);
    }
}
```

## Pièges courants

- Chronométrer avec `System.nanoTime()` dès le premier appel.
- Croire qu'une chauffe longue corrige un benchmark mal écrit.

## À retenir

- La chauffe n'entre pas dans le résultat.
- JMH la gère avec `@Warmup`.
