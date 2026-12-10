---
mot: ALEATOIRE
titre: Données aléatoires
niveau: 2
voir_aussi: [GRAINE, PROPERTY, FLAKY]
docs:
  - titre: Documentation Java – Random
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Random.html
defis:
  - affirmation: "Un test avec des données aléatoires peut rester impossible à rejouer."
    reponse: faux
    explication: "On fixe ou on affiche la graine pour le rejouer."
    phrase: "On garde la graine pour pouvoir rejouer un échec."
  - affirmation: "Des données aléatoires explorent des cas auxquels on n'aurait pas pensé."
    reponse: vrai
    explication: "Elles varient à chaque exécution."
    phrase: "Des données aléatoires explorent des cas imprévus."
---

## Définition

Des données **aléatoires** varient d'une exécution à l'autre : elles explorent des cas **imprévus**. Mais un test qui échoue au hasard doit pouvoir être **rejoué** : on fixe ou on affiche la **graine** du générateur.

## Analogie

Tirer des cartes au hasard pour tester une règle de jeu : on note l'ordre du paquet pour refaire la partie.

## En Java

```java
import java.util.Random;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ValeurAbsolueTest {
    @Test
    void toujoursPositive() {
        long graine = System.nanoTime();
        Random r = new Random(graine);
        for (int i = 0; i < 1000; i++) {
            int x = r.nextInt(2000) - 1000;
            assertTrue(Math.abs(x) >= 0, "graine " + graine);   // la graine permet de rejouer
        }
    }
}
```

## Pièges courants

- Utiliser des données aléatoires sans pouvoir rejouer l'échec.
- Remplacer tous les exemples précis par du hasard : les cas limites risquent d'être oubliés.

## À retenir

- Des données aléatoires explorent des cas imprévus.
- On garde la graine pour pouvoir rejouer un échec.
