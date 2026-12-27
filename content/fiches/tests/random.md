---
mot: RANDOM
titre: "Random"
niveau: 1
voir_aussi: [DATA, VALUE, FAIL]
docs:
  - titre: "MDN – Math.random"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random
defis:
  - affirmation: "Fixer la graine rend un tirage reproductible."
    reponse: vrai
    explication: "La même graine redonne la même série."
    phrase: "Fixer la graine rend le test reproductible."
  - affirmation: "`java.util.Random` convient pour générer des mots de passe."
    reponse: faux
    explication: "Il est prévisible."
    phrase: "Utiliser `java.util.Random` pour un mot de passe : préférer `SecureRandom`."
---

## Définition

Random désigne **le hasard** : une valeur différente et imprévisible à chaque appel. Dans un test, il faut le maîtriser, sinon le résultat change d'une exécution à l'autre.

## Analogie

Un dé : impossible de rejouer exactement la même partie.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import java.util.Random;
import org.junit.jupiter.api.Test;

class GraineTest {
    @Test
    void memeGraineMemeTirage() {
        assertEquals(new Random(42).nextInt(), new Random(42).nextInt()); // graine fixée
    }
}
```

## Pièges courants

- Tirer des valeurs au hasard sans pouvoir rejouer l'échec.
- Utiliser `java.util.Random` pour un mot de passe : préférer `SecureRandom`.

## À retenir

- Fixer la graine rend le test reproductible.
- Un test doit donner le même verdict à chaque fois.
