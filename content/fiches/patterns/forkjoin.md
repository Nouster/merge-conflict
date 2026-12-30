---
mot: FORKJOIN
titre: Fork/Join
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Fork/Join
  url: https://docs.oracle.com/javase/tutorial/essential/concurrency/forkjoin.html
defis:
- affirmation: Sous un certain seuil, il vaut mieux calculer directement que découper encore.
  reponse: vrai
  explication: Diviser, calculer, réunir.
  phrase: Diviser, calculer, réunir.
- affirmation: Plus les tâches sont minuscules, plus le calcul est rapide.
  reponse: faux
  explication: Garder un seuil sous lequel on calcule directement.
  phrase: 'Découper en tâches minuscules : garder un seuil sous lequel on calcule directement.'
---

## Définition

Le modèle fork/join **divise une tâche en sous-tâches parallèles puis combine leurs résultats**. Il exploite plusieurs cœurs pour les problèmes qui se découpent récursivement.

## Analogie

Se partager une pile de copies à corriger puis additionner les notes.

## En Java

```java
import java.util.concurrent.*;

class Sum extends RecursiveTask<Long> {
    final int from, to;
    Sum(int f, int t) { from = f; to = t; }
    protected Long compute() {
        if (to - from < 1000) { long s = 0; for (int i = from; i < to; i++) s += i; return s; }
        var left = new Sum(from, (from + to) / 2); left.fork(); // lancé en parallèle
        return new Sum((from + to) / 2, to).compute() + left.join(); }
}
```

## Pièges courants

- Découper en tâches minuscules : garder un seuil sous lequel on calcule directement.
- Faire des entrées-sorties bloquantes dans ces tâches : réserver le pool au calcul.

## À retenir

- Diviser, calculer, réunir.
- Un seuil arrête le découpage.
