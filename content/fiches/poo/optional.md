---
mot: OPTIONAL
titre: Optional
niveau: 3
voir_aussi: ["NULL", LAMBDA, STREAM, SUPPLIER]
docs:
  - titre: Oracle – Classe Optional
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Optional.html
defis:
  - affirmation: "`Optional.get()` est sûr : il ne lève jamais d'exception."
    reponse: faux
    explication: "Sur un `Optional` vide, `get()` lève `NoSuchElementException` : préférer `orElse` ou `ifPresent`."
    phrase: "Appeler `get()` sans vérifier : on retrouve l'exception qu'on voulait éviter."
  - affirmation: "`Optional` est fait pour les valeurs de retour."
    reponse: vrai
    explication: "Il dit à l'appelant que l'absence est possible, sans passer par `null`."
    phrase: "Valeur présente ou absente, jamais `null`."
---

## Définition

**`Optional<T>`** est un conteneur qui contient **une valeur ou rien**. Il oblige l'appelant à décider quoi faire en cas d'absence, au lieu de risquer une `NullPointerException`.

## Analogie

Une boîte transparente : on voit tout de suite si elle est vide, avant d'y mettre la main.

## En Java

```java
import java.util.Optional;

class Demo {
    Optional<String> trouver(String id) {
        return id.isEmpty() ? Optional.empty() : Optional.of("Ada");
    }

    void exemple() {
        String nom = trouver("42").orElse("inconnu");
        trouver("42").ifPresent(n -> System.out.println(n));
    }
}
```

## Pièges courants

- Appeler `get()` sans vérifier : on retrouve l'exception qu'on voulait éviter.
- L'utiliser en paramètre ou en attribut : c'est un abus, il est prévu pour les retours.

## À retenir

- Valeur présente ou absente, jamais `null`.
- `orElse`, `orElseGet` et `ifPresent` pour traiter l'absence.
