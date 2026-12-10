---
mot: HYPOTHESE
titre: Hypothèse (débogage)
niveau: 1
voir_aussi: [DEBUG, CAUSE, SYMPTOME]
docs:
  - titre: Wikipédia – Débogage
    url: https://fr.wikipedia.org/wiki/D%C3%A9bogage
defis:
  - affirmation: "Pour déboguer, il vaut mieux modifier le code au hasard jusqu'à ce que ça marche."
    reponse: faux
    explication: "On formule une hypothèse et on la teste."
    phrase: "On formule une hypothèse, puis on la vérifie."
  - affirmation: "Un test qui échoue peut servir à vérifier une hypothèse."
    reponse: vrai
    explication: "Il reproduit le cas suspect."
    phrase: "Un test peut vérifier une hypothèse."
---

## Définition

Déboguer, c'est faire des **hypothèses** sur la cause d'un bug et les **vérifier** une par une : « le total est faux parce que la remise s'applique deux fois ». On garde celle qui résiste à l'expérience.

## Analogie

Un détective : il soupçonne, vérifie les alibis, puis conclut.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class RemiseTest {
    @Test
    void hypotheseRemiseAppliqueeUneSeuleFois() {   // on vérifie l'hypothèse
        assertEquals(90, Remise.appliquer(100, 10));
    }
}
class Remise { static int appliquer(int p, int r) { return p - p * r / 100; } }
```

## Pièges courants

- Changer plusieurs choses à la fois : on ne sait plus laquelle a réglé le problème.
- S'accrocher à une hypothèse que les faits contredisent.

## À retenir

- On formule une hypothèse, puis on la vérifie.
- Un test peut vérifier une hypothèse.
