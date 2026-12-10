---
mot: METRIQUE
titre: Métrique
niveau: 2
voir_aussi: [COUVERTURE, TAUX, CIBLE]
docs:
  - titre: Wikipédia – Loi de Goodhart
    url: https://fr.wikipedia.org/wiki/Loi_de_Goodhart
defis:
  - affirmation: "Une métrique de qualité ne peut pas être trompée."
    reponse: faux
    explication: "Quand elle devient un objectif, on apprend à la tromper."
    phrase: "Quand une métrique devient un objectif, on apprend à la tromper."
  - affirmation: "Une métrique se lit dans le temps : sa tendance compte plus que sa valeur."
    reponse: vrai
    explication: "Une couverture qui baisse est un signal."
    phrase: "Une métrique se lit dans le temps, par sa tendance."
---

## Définition

Une **métrique** est une **mesure chiffrée** du code ou des tests : couverture, complexité, nombre de bugs. C'est un **indicateur**, pas un but. La loi de **Goodhart** rappelle qu'une mesure devenue objectif cesse d'être fiable.

## Analogie

Le thermomètre : il signale la fièvre, mais casser le thermomètre ne soigne personne.

## En Java

```java
import org.junit.jupiter.api.Test;

class TricheTest {
    @Test
    void couvreSansVerifier() {
        Tva.ttc(100);   // la couverture monte… mais aucune assertion : la métrique est trompée
    }
}
class Tva { static double ttc(double ht) { return ht * 1.2; } }
```

## Pièges courants

- Faire d'une métrique un objectif chiffré : on finit par la tromper.
- Lire une valeur isolée au lieu de suivre la tendance.

## À retenir

- Une métrique se lit dans le temps, par sa tendance.
- Quand une métrique devient un objectif, on apprend à la tromper.
