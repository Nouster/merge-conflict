---
mot: "CONSTANTE"
titre: "Constante"
niveau: 1
voir_aussi: ["VARIABLE", "TYPE", "ATTRIBUT"]
docs:
  - titre: The Java Tutorials – Variables de classe et constantes
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html
defis:
  - affirmation: "Une variable `final` peut être modifiée une seule fois par la suite."
    reponse: faux
    explication: "Elle ne peut plus changer après son initialisation."
    phrase: "Croire que `final` rend un objet immuable : la référence ne change plus, mais l'objet peut être modifié."
  - affirmation: "Par convention, le nom d'une constante s'écrit en majuscules."
    reponse: vrai
    explication: "Par exemple `TVA` ou `MAX_ESSAIS`."
    phrase: "Nom en majuscules, souvent `static`."
---

## Définition

Une **constante** est une valeur qui **ne change plus** après son initialisation. En Java, on la déclare avec **`final`**, souvent avec `static` pour la partager.

## Analogie

Le prix affiché sur une étiquette collée à la boîte : il ne change pas à chaque passage en caisse.

## En Java

```java
class Prix {
    static final double TVA = 0.2;     // constante partagée

    double ttc(double ht) {
        return ht * (1 + TVA);
    }
}
```

## Pièges courants

- Croire que `final` rend un objet immuable : la référence ne change plus, mais l'objet peut être modifié.
- Écrire les valeurs magiques dans le code (`0.2` partout) : une constante nommée se lit et se change en un seul endroit.

## À retenir

- `final` : une seule initialisation.
- Nom en majuscules, souvent `static`.
