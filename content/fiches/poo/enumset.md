---
mot: ENUMSET
titre: EnumSet
niveau: 3
voir_aussi: []
docs:
- titre: Documentation EnumSet
  url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/EnumSet.html
defis:
- affirmation: Un EnumSet se crée avec une méthode comme of ou noneOf.
  reponse: vrai
  explication: On le crée par une méthode de fabrique.
  phrase: On le crée par une méthode de fabrique.
- affirmation: Un EnumSet se construit directement avec new, comme un HashSet.
  reponse: faux
  explication: Passer par of, noneOf ou allOf.
  phrase: 'Écrire new EnumSet<>() : passer par of, noneOf ou allOf.'
---

## Définition

Ensemble Java **réservé aux constantes d'une même enum**. Il est très rapide car il les représente par des bits.

## Analogie

Une rangée d'interrupteurs, un par jour de la semaine : allumé ou éteint.

## En Java

```java
import java.util.*;
enum Jour { LUNDI, MARDI, SAMEDI }
class Demo {
    Set<Jour> repos() {
        return EnumSet.of(Jour.SAMEDI); // ensemble d'enum
    }
}
```

## Pièges courants

- Écrire new EnumSet<>() : passer par of, noneOf ou allOf.
- Y ranger null : seules les constantes de l'enum sont admises.

## À retenir

- On le crée par une méthode de fabrique.
- Il suit l'ordre de déclaration de l'enum.
