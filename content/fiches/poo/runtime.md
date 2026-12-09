---
mot: RUNTIME
titre: RuntimeException
niveau: 2
voir_aussi: [EXCEPTION, CHECKED, "NULL", THROW]
docs:
  - titre: The Java Tutorials – Les trois types d'exceptions
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/catchOrDeclare.html
defis:
  - affirmation: "Le compilateur refuse un programme qui ne traite pas une `RuntimeException`."
    reponse: faux
    explication: "Elle n'est pas vérifiée : le compilateur n'impose rien."
    phrase: "Les attraper pour « faire taire » le bug au lieu de le corriger."
  - affirmation: "`NullPointerException` est une `RuntimeException`."
    reponse: vrai
    explication: "Comme `IllegalArgumentException` ou `ArithmeticException`."
    phrase: "Non vérifiées par le compilateur."
---

## Définition

**`RuntimeException`** est la famille des exceptions **non vérifiées** : elles signalent en général un **bug du programme** (référence nulle, indice hors limites). Le compilateur n'impose pas de les traiter.

## Analogie

Une panne due à une erreur de montage : on ne la gère pas, on la corrige.

## En Java

```java
class Demo {
    int premier(int[] t) {
        return t[0];          // ArrayIndexOutOfBoundsException si le tableau est vide
    }

    void verifier(String s) {
        if (s == null) {
            throw new IllegalArgumentException("s est obligatoire");
        }
    }
}
```

## Pièges courants

- Les attraper pour « faire taire » le bug au lieu de le corriger.
- Croire qu'on ne doit jamais en lancer : valider ses arguments est une bonne pratique.

## À retenir

- Non vérifiées par le compilateur.
- Elles signalent surtout des erreurs de programmation.
