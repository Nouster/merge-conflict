---
mot: CONSUMER
titre: Consumer
niveau: 3
voir_aussi: [LAMBDA, PREDICATE, SUPPLIER, STREAM]
docs:
  - titre: Oracle – Interface Consumer
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/Consumer.html
defis:
  - affirmation: "Un `Consumer` renvoie le résultat de son traitement."
    reponse: faux
    explication: "Sa méthode `accept` ne renvoie rien (`void`)."
    phrase: "Y mettre un calcul dont on attend le résultat : il est perdu."
  - affirmation: "`forEach` attend un `Consumer`."
    reponse: vrai
    explication: "Il applique l'action à chaque élément."
    phrase: "`T -> void`, méthode `accept`."
---

## Définition

Un **`Consumer<T>`** est une **fonction qui reçoit une valeur et ne renvoie rien**. Elle sert à produire un **effet** : afficher, enregistrer, envoyer.

## Analogie

Une boîte aux lettres : on y dépose quelque chose, rien n'en ressort.

## En Java

```java
import java.util.List;
import java.util.function.Consumer;

class Demo {
    void exemple() {
        Consumer<String> afficher = s -> System.out.println(s);
        List.of("a", "b").forEach(afficher);
        afficher.andThen(s -> System.out.println(s.length())).accept("salut");
    }
}
```

## Pièges courants

- Y mettre un calcul dont on attend le résultat : il est perdu.
- Modifier la liste qu'on parcourt dans `forEach` : exception.

## À retenir

- `T -> void`, méthode `accept`.
- `andThen` enchaîne deux actions.
