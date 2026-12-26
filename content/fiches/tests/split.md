---
mot: SPLIT
titre: Méthode split
niveau: 2
voir_aussi: [STRING, ARRAY, PARSE]
docs:
  - titre: Java – String
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html
defis:
  - affirmation: "En Java, le séparateur est une expression régulière."
    reponse: vrai
    explication: "Certains caractères doivent être échappés."
    phrase: "Le séparateur Java est une expression régulière."
  - affirmation: "Les champs vides de fin sont conservés par défaut."
    reponse: faux
    explication: "Ils sont retirés sauf avec une limite négative."
    phrase: "Croire que les champs vides de fin sont conservés : ils sont retirés par défaut."
---

## Définition

`split` **découpe une chaîne en tableau** à chaque occurrence d'un séparateur. En Java, ce séparateur est une **expression régulière**, ce qui réserve des surprises avec le point ou la barre verticale.

## Analogie

Des ciseaux qui coupent un ruban à chaque nœud.

## En Java

```java
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;

class DecoupeTest {
    @Test void decoupeUneLigne() {
        String[] champs = "Ada;36".split(";"); // tableau de deux éléments
        Assertions.assertArrayEquals(new String[] {"Ada", "36"}, champs);
        Assertions.assertEquals(3, "1.2.3".split("\\.").length); // point échappé
    }
}
```

## Pièges courants

- Découper sur `.` sans l'échapper : en Java, il désigne n'importe quel caractère.
- Croire que les champs vides de fin sont conservés : ils sont retirés par défaut.

## À retenir

- Le séparateur Java est une expression régulière.
- Tester les champs vides.
