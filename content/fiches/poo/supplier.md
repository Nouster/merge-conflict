---
mot: SUPPLIER
titre: Supplier
niveau: 3
voir_aussi: [LAMBDA, OPTIONAL, CONSUMER, PREDICATE]
docs:
  - titre: Oracle – Interface Supplier
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/Supplier.html
defis:
  - affirmation: "Un `Supplier` calcule sa valeur au moment où on le crée."
    reponse: faux
    explication: "Il ne calcule que lorsqu'on appelle `get()` : c'est ce qui permet de retarder le calcul."
    phrase: "Utiliser `orElse(lourd())` : le calcul est fait même si la valeur existe, `orElseGet` l'évite."
  - affirmation: "Un `Supplier` ne reçoit aucun paramètre."
    reponse: vrai
    explication: "Sa méthode `get()` n'a pas d'argument."
    phrase: "Calcul retardé, à la demande."
---

## Définition

Un **`Supplier<T>`** est une **fonction sans paramètre qui fournit une valeur**. Il sert à **retarder un calcul** coûteux jusqu'au moment où l'on en a vraiment besoin.

## Analogie

Un distributeur : il ne prépare rien tant que personne n'appuie sur le bouton.

## En Java

```java
import java.util.Optional;
import java.util.function.Supplier;

class Demo {
    String lourd() { return "calcul coûteux"; }

    void exemple() {
        Optional<String> o = Optional.of("déjà là");
        Supplier<String> defaut = () -> lourd();
        String v = o.orElseGet(defaut);      // lourd() n'est pas appelé ici
    }
}
```

## Pièges courants

- Utiliser `orElse(lourd())` : le calcul est fait même si la valeur existe, `orElseGet` l'évite.
- Croire que la valeur est mémorisée : elle est recalculée à chaque `get()`.

## À retenir

- Aucun paramètre, un résultat.
- Calcul retardé, à la demande.
