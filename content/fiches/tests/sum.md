---
mot: SUM
titre: "Somme et précision flottante"
niveau: 3
voir_aussi: [AVG, DELTA, COUNT, STREAM]
docs:
  - titre: "Javadoc – DoubleStream"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/DoubleStream.html
defis:
  - affirmation: "L'ordre d'addition de flottants peut changer le résultat."
    reponse: vrai
    explication: "Les arrondis s'enchaînent différemment."
    phrase: "L'ordre d'addition peut changer le dernier chiffre."
  - affirmation: "Une somme de `double` se vérifie avec une égalité exacte."
    reponse: faux
    explication: "Il faut une tolérance."
    phrase: "Comparer une somme de `double` avec une égalité exacte."
---

## Définition

Une somme **additionne les valeurs d'une collection**. Avec des nombres à virgule flottante, le résultat s'approche de la valeur attendue sans toujours l'égaler.

## Analogie

Additionner des prix arrondis : le total peut différer d'un centime selon le moment de l'arrondi.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.stream.DoubleStream;
import org.junit.jupiter.api.Test;

class TotalTest {
    @Test
    void additionne() {
        double total = DoubleStream.of(0.1, 0.2).sum();
        assertEquals(0.3, total, 1e-9); // tolérance, pas égalité exacte
    }
}
```

## Pièges courants

- Comparer une somme de `double` avec une égalité exacte.
- Calculer des montants d'argent en `double` au lieu de `BigDecimal` ou de centimes entiers.

## À retenir

- Comparer les flottants avec une tolérance.
- L'ordre d'addition peut changer le dernier chiffre.
