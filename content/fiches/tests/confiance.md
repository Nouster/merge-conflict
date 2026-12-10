---
mot: CONFIANCE
titre: Confiance (tests)
niveau: 1
voir_aussi: [FILET, REGRESSION, FLAKY]
docs:
  - titre: Martin Fowler – Self Testing Code
    url: https://martinfowler.com/bliki/SelfTestingCode.html
defis:
  - affirmation: "Des tests qui échouent au hasard renforcent la confiance."
    reponse: faux
    explication: "On apprend à les ignorer, et on rate les vrais échecs."
    phrase: "Des tests instables détruisent la confiance."
  - affirmation: "De bons tests permettent de modifier le code sans peur."
    reponse: vrai
    explication: "Une erreur est signalée tout de suite."
    phrase: "De bons tests permettent de modifier le code sans peur."
---

## Définition

Les tests donnent **confiance** : on peut **modifier** le code, le nettoyer ou livrer, en sachant qu'une erreur serait signalée. Cette confiance tient seulement si les tests sont **fiables**.

## Analogie

Une corde d'escalade : on ose grimper plus haut quand on sait qu'elle tient.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class TvaTest {
    @Test
    void ttc() {   // tant qu'il est vert, on peut réécrire Tva.ttc() sans crainte
        assertEquals(120.0, Tva.ttc(100), 0.001);
    }
}
class Tva { static double ttc(double ht) { return ht * 1.2; } }
```

## Pièges courants

- Garder des tests qui échouent au hasard : on finit par les ignorer.
- Croire que beaucoup de tests veut dire beaucoup de confiance : ils doivent vérifier ce qui compte.

## À retenir

- De bons tests permettent de modifier le code sans peur.
- Des tests instables détruisent la confiance.
