---
mot: SEED
titre: "Seed (graine aléatoire)"
niveau: 2
voir_aussi: [RANDOM, STABLE, SHRINK, BOUND]
docs:
  - titre: "Javadoc – Random"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Random.html
defis:
  - affirmation: "Noter la graine permet de rejouer un échec aléatoire."
    reponse: vrai
    explication: "La suite est reproductible."
    phrase: "Afficher la graine en cas d'échec."
  - affirmation: "Un générateur avec graine connue convient pour des jetons de sécurité."
    reponse: faux
    explication: "La suite est prévisible."
    phrase: "Croire qu'un générateur avec graine convient à la sécurité."
---

## Définition

La seed est **la valeur de départ d'un générateur pseudo-aléatoire**. La même graine redonne la même suite, ce qui permet de rejouer un échec.

## Analogie

Le numéro d'une partie de cartes prémélangée : le reprendre redonne la même donne.

## En Java

```java
import java.util.Random;

class Demo {
    boolean memeSuite() {
        Random a = new Random(42L); // même seed
        Random b = new Random(42L);
        return a.nextInt() == b.nextInt();
    }
}
```

## Pièges courants

- Tirer des données au hasard sans noter la graine : l'échec devient impossible à rejouer.
- Croire qu'un générateur avec graine convient à la sécurité.

## À retenir

- Même graine, même suite.
- Afficher la graine en cas d'échec.
