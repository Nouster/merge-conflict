---
mot: NANOS
titre: "Nanosecondes et mesure de durée"
niveau: 3
voir_aussi: [TICK, LATENCY, TIMEOUT, WARMUP]
docs:
  - titre: "Javadoc – System.nanoTime"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/System.html#nanoTime()
defis:
  - affirmation: "`nanoTime` sert aux durées, pas à dater un évènement."
    reponse: vrai
    explication: "Son origine est arbitraire."
    phrase: "Utiliser `nanoTime` pour les durées, `Instant` pour les dates."
  - affirmation: "`System.nanoTime()` donne l'heure courante."
    reponse: faux
    explication: "C'est un compteur sans date."
    phrase: "Prendre `nanoTime` pour l'heure courante."
---

## Définition

`System.nanoTime()` fournit un compteur en nanosecondes **destiné à mesurer des durées**. Seule la différence entre deux lectures a un sens, et la précision réelle dépend de la machine.

## Analogie

Un chronomètre : il ne donne pas l'heure, mais mesure bien un intervalle.

## En Java

```java
class Chrono {
    static long dureeMillis(Runnable tache) {
        long debut = System.nanoTime();
        tache.run();
        long ecart = System.nanoTime() - debut; // seule la différence compte
        return ecart / 1_000_000;
    }
}
```

## Pièges courants

- Prendre `nanoTime` pour l'heure courante.
- Affirmer dans un test unitaire qu'un calcul dure moins de quelques millisecondes.

## À retenir

- Utiliser `nanoTime` pour les durées, `Instant` pour les dates.
- Un seuil serré rend le test instable ; JMH sert aux mesures fines.
