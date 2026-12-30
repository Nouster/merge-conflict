---
mot: FUTURE
titre: Future
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Future
  url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/Future.html
defis:
- affirmation: L'appel à get attend la fin du calcul si elle n'a pas eu lieu.
  reponse: vrai
  explication: get bloque jusqu'à la fin du calcul.
  phrase: get bloque jusqu'à la fin du calcul.
- affirmation: Appeler get juste après submit ne bloque jamais.
  reponse: faux
  explication: Faire d'abord le travail indépendant, puis attendre.
  phrase: 'Appeler get juste après submit : faire d''abord le travail indépendant, puis attendre.'
---

## Définition

Un Future représente **le résultat d'un calcul asynchrone qui n'est peut-être pas encore disponible**. On lance le travail, on continue, puis on demande la valeur quand on en a besoin.

## Analogie

Un ticket de vestiaire, qu'on échange plus tard contre son manteau.

## En Java

```java
import java.util.concurrent.*;

class Demo {
    public static void main(String[] args) throws Exception {
        var pool = Executors.newSingleThreadExecutor();
        Future<Integer> f = pool.submit(() -> 6 * 7); // résultat à venir
        System.out.println(f.get());
        pool.shutdown();
    }
}
```

## Pièges courants

- Appeler get juste après submit : faire d'abord le travail indépendant, puis attendre.
- Attendre sans limite : utiliser get avec un délai maximal.

## À retenir

- get bloque jusqu'à la fin du calcul.
- Le Future se lit, il ne se complète pas.
