---
mot: LAMBDA
titre: Lambda
niveau: 3
voir_aussi: [INTERFACE, STREAM, DELEGATION]
docs:
  - titre: Tutoriel Java (Oracle) – Lambda Expressions
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html
defis:
  - affirmation: "Une variable locale utilisée dans une lambda doit être effectivement `final`."
    reponse: vrai
    explication: "On ne peut pas la modifier."
    phrase: "Variables capturées effectivement final."
  - affirmation: "Une lambda peut implémenter n'importe quelle interface."
    reponse: faux
    explication: "Seulement une interface fonctionnelle (une seule méthode abstraite)."
    phrase: "Implémente une interface fonctionnelle."
---

## Définition

Une **lambda** est une **fonction anonyme** écrite en une ligne, `(a, b) -> a + b`, qu'on passe comme une valeur. Elle implémente une interface qui n'a qu'une méthode abstraite (interface fonctionnelle).

## Analogie

Un post-it avec une consigne qu'on tend à quelqu'un : « quand tu as fini, range ça ». Pas besoin d'embaucher un employé pour si peu.

## En Java

```java
import java.util.Comparator;
import java.util.List;
import java.util.ArrayList;

class Demo {
    public static void main(String[] args) {
        List<String> noms = new ArrayList<>(List.of("Grace", "Ada", "Alan"));
        noms.sort(Comparator.comparing(n -> n.length()));   // la lambda est le critère
        noms.forEach(n -> System.out.println(n));
    }
}
```

## Pièges courants

- Modifier une variable locale capturée : elle doit être effectivement `final`.
- Écrire une lambda de vingt lignes : une méthode nommée serait plus lisible.

## À retenir

- Fonction anonyme passée comme une valeur.
- Implémente une interface fonctionnelle.
- Variables capturées effectivement final.
