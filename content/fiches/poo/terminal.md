---
mot: TERMINAL
titre: "Opération terminale"
niveau: 3
voir_aussi: [PIPELINE, STREAM]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "`count` est une opération terminale."
    reponse: vrai
    explication: "Elle renvoie une valeur."
    phrase: "`toList`, `count`, `forEach`."
  - affirmation: "`map` est une opération terminale."
    reponse: faux
    explication: "`map` est intermédiaire."
    phrase: "Attendre un effet sans opération terminale."
---

## Définition

Une opération terminale **déclenche le flux et produit un résultat**.

## Analogie

Le bout de la chaîne de montage, où sort le produit.

## En Java

```java
class Exemple {
  void exemple() {
    long n = java.util.stream.Stream.of(1, 2).filter(i -> i > 1).count();
  }
}
```

## Pièges courants

- Attendre un effet sans opération terminale.
- Vouloir réutiliser le flux après.

## À retenir

- `toList`, `count`, `forEach`.
- Une seule par flux.
