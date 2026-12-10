---
mot: COUT
titre: Coût d'un bug
niveau: 1
voir_aussi: [BUG, UNITAIRE, AUTOMATISER]
docs:
  - titre: Wikipédia – Bogue
    url: https://fr.wikipedia.org/wiki/Bogue_(informatique)
defis:
  - affirmation: "Un bug coûte pareil, qu'on le trouve en développement ou chez le client."
    reponse: faux
    explication: "Plus il est trouvé tard, plus il coûte cher."
    phrase: "Plus un bug est trouvé tard, plus il coûte cher."
  - affirmation: "Les tests unitaires trouvent les bugs au moment le moins cher."
    reponse: vrai
    explication: "Pendant qu'on écrit le code."
    phrase: "Les tests unitaires trouvent les bugs au moment le moins cher."
---

## Définition

Le **coût** d'un bug **grimpe** avec le temps : trouvé en écrivant le code, il se corrige en une minute ; trouvé par un client, il faut l'analyser, le corriger, relivrer et parfois dédommager.

## Analogie

Une fissure dans un mur : un peu d'enduit aujourd'hui, ou des travaux de fondation dans dix ans.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class FactureTest {
    @Test
    void arrondiAuCentime() {   // bug trouvé ici : une minute ; chez le client : des jours
        assertEquals(333, Facture.tiers(1000));
    }
}
class Facture { static long tiers(long centimes) { return centimes / 3; } }
```

## Pièges courants

- Repousser les tests « à plus tard » : le bug coûtera plus cher.
- Ne compter que le temps de correction, et oublier l'analyse et la relivraison.

## À retenir

- Plus un bug est trouvé tard, plus il coûte cher.
- Les tests unitaires trouvent les bugs au moment le moins cher.
