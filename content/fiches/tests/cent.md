---
mot: CENT
titre: 100 % de couverture
niveau: 2
voir_aussi: [CIBLE, COUVERTURE, MUTATION]
docs:
  - titre: Martin Fowler – Test Coverage
    url: https://martinfowler.com/bliki/TestCoverage.html
defis:
  - affirmation: "100 % de couverture prouve qu'il n'y a plus de bug."
    reponse: faux
    explication: "Les tests peuvent tout exécuter sans bien vérifier."
    phrase: "100 % de couverture ne prouve pas l'absence de bug."
  - affirmation: "Les derniers pourcentages de couverture coûtent souvent le plus cher."
    reponse: vrai
    explication: "Cas d'erreur rares, code défensif."
    phrase: "Les derniers pourcentages coûtent souvent le plus cher."
---

## Définition

Viser **100 %** de couverture coûte cher et **ne prouve rien** : un test peut exécuter chaque ligne sans rien vérifier. Martin Fowler résume : une couverture basse révèle un problème, une couverture haute ne prouve pas l'absence de problème.

## Analogie

Avoir lu toutes les pages d'un manuel ne prouve pas qu'on l'a compris.

## En Java

```java
import org.junit.jupiter.api.Test;

class TvaTest {
    @Test
    void couvreTout() {
        Tva.ttc(100);   // 100 % de couverture… et aucune vérification
    }
}
class Tva { static double ttc(double ht) { return ht * 1.2; } }
```

## Pièges courants

- Croire que 100 % de couverture prouve l'absence de bug.
- Dépenser beaucoup d'efforts pour les derniers pourcents sur du code sans risque.

## À retenir

- 100 % de couverture ne prouve pas l'absence de bug.
- Les derniers pourcentages coûtent souvent le plus cher.
