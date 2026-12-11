---
mot: COVARIANCE
titre: Covariance
niveau: 3
voir_aussi: [WILDCARD, BORNE, ERASURE, COLLECTION]
docs:
  - titre: The Java Tutorials – Génériques, héritage et sous-types
    url: https://docs.oracle.com/javase/tutorial/java/generics/inheritance.html
defis:
  - affirmation: "`List<Integer>` est une sous-classe de `List<Number>`."
    reponse: faux
    explication: "Les génériques sont invariants : il faut un `?` avec borne, comme `List<? extends Number>`."
    phrase: "Remplir un tableau covariant avec le mauvais sous-type : l'erreur n'arrive qu'à l'exécution."
  - affirmation: "Un tableau `Integer[]` peut être affecté à un `Number[]`."
    reponse: vrai
    explication: "Les tableaux sont covariants, avec un risque de `ArrayStoreException`."
    phrase: "Génériques : invariants, sauf avec `? extends`."
---

## Définition

La **covariance** signifie qu'un type composé **suit le sens de l'héritage** : si `Integer` est un `Number`, alors `Integer[]` est un `Number[]`. Les **tableaux** sont covariants ; les **génériques** ne le sont pas.

## Analogie

Si une boîte de pommes est une boîte de fruits : pratique, mais on pourrait y glisser une poire.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Demo {
    void exemple() {
        Number[] t = new Integer[1];
        // t[0] = 2.5;                    // ArrayStoreException à l'exécution
        List<Integer> entiers = new ArrayList<>();
        // List<Number> nombres = entiers; // refusé dès la compilation
    }
}
```

## Pièges courants

- Remplir un tableau covariant avec le mauvais sous-type : l'erreur n'arrive qu'à l'exécution.
- Chercher à affecter `List<Integer>` à `List<Number>` : le compilateur le refuse, volontairement.

## À retenir

- Tableaux : covariants et risqués.
- Génériques : invariants, sauf avec `? extends`.
