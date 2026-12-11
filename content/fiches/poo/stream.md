---
mot: STREAM
titre: Stream
niveau: 3
voir_aussi: [LAMBDA, DELEGATION, IMMUABLE]
docs:
  - titre: Javadoc – java.util.stream
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html
defis:
  - affirmation: "Réutiliser un stream déjà consommé lève une `IllegalStateException`."
    reponse: vrai
    explication: "Un stream ne sert qu'une fois."
    phrase: "Réutiliser un stream déjà consommé : `IllegalStateException`."
  - affirmation: "Un stream exécute `filter` et `map` même sans opération terminale."
    reponse: faux
    explication: "Il est paresseux : rien ne tourne sans terminale."
    phrase: "Paresseux : rien ne tourne sans terminale."
---

## Définition

Un **Stream** enchaîne des opérations sur une collection : `filter`, `map`, puis une opération **terminale** comme `count` ou `toList`. On décrit **quoi** obtenir plutôt que d'écrire la boucle ; rien n'est calculé avant l'opération terminale.

## Analogie

Une chaîne de tri postal : chaque poste fait une seule chose (trier, tamponner, compter), et le tapis ne démarre que si quelqu'un attend au bout.

## En Java

```java
import java.util.List;

record Commande(String client, int montant, boolean payee) {}

class Demo {
    public static void main(String[] args) {
        List<Commande> commandes = List.of(
            new Commande("Ada", 42, true), new Commande("Alan", 10, false), new Commande("Ada", 8, true));
        int total = commandes.stream()
            .filter(Commande::payee)          // garder les payées
            .mapToInt(Commande::montant)      // ne garder que les montants
            .sum();                           // opération terminale : le calcul a lieu ici
        System.out.println(total);            // 50
    }
}
```

## Pièges courants

- Réutiliser un stream déjà consommé : `IllegalStateException`.
- Modifier une variable extérieure dans un `forEach` au lieu d'utiliser `sum`, `count` ou `collect`.

## À retenir

- filter, map, puis une opération terminale.
- Paresseux : rien ne tourne sans terminale.
- Un stream ne sert qu'une fois.
