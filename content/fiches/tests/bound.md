---
mot: BOUND
titre: "Bound (borne)"
niveau: 2
voir_aussi: [RANDOM, RANGE, BOUNDARY, LIMIT]
docs:
  - titre: "Javadoc – Random"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Random.html
defis:
  - affirmation: "`nextInt` refuse une borne nulle ou négative."
    reponse: vrai
    explication: "Une exception est levée."
    phrase: "Passer 0 ou un nombre négatif, ce qui lève `IllegalArgumentException`."
  - affirmation: "`nextInt(6)` peut renvoyer 6."
    reponse: faux
    explication: "La borne est exclue."
    phrase: "Croire que `nextInt(6)` peut renvoyer 6."
---

## Définition

Une bound est **la limite d'un intervalle de valeurs**. Dans `Random.nextInt(bound)`, la borne haute est exclue et doit être strictement positive.

## Analogie

Un portique de hauteur : la limite marque où le passage s'arrête.

## En Java

```java
import java.util.Random;

class Demo {
    int de() {
        Random hasard = new Random();
        return hasard.nextInt(6) + 1; // bound 6 exclu : résultat de 1 à 6
    }
}
```

## Pièges courants

- Croire que `nextInt(6)` peut renvoyer 6.
- Passer 0 ou un nombre négatif, ce qui lève `IllegalArgumentException`.

## À retenir

- Borne haute exclue.
- Tester juste sous, sur et au-dessus d'une limite.
