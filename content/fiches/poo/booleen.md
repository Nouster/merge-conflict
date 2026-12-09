---
mot: "BOOLEEN"
titre: "boolean"
niveau: 1
voir_aussi: ["TYPE", "BOUCLE", "INT"]
docs:
  - titre: The Java Tutorials – Types de données primitifs
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "En Java, `0` est équivalent à `false`."
    reponse: faux
    explication: "Non : un `boolean` ne vaut que `true` ou `false`."
    phrase: "Utiliser `0` ou `1` comme booléen : Java ne convertit pas, seuls `true` et `false` sont acceptés."
  - affirmation: "Une comparaison comme `age >= 18` donne un booléen."
    reponse: vrai
    explication: "Utile dans un `if` ou une boucle."
    phrase: "Résultat d'une comparaison."
---

## Définition

Un **booléen** (`boolean`) est un type qui ne peut valoir que **`true`** ou **`false`**. Il est le résultat des comparaisons et sert de condition aux `if` et aux boucles.

## Analogie

Un interrupteur : allumé ou éteint, rien entre les deux.

## En Java

```java
class Demo {
    void exemple() {
        int age = 20;
        boolean majeur = age >= 18;     // true
        if (majeur) {
            System.out.println("Accès autorisé");
        }
    }
}
```

## Pièges courants

- Utiliser `0` ou `1` comme booléen : Java ne convertit pas, seuls `true` et `false` sont acceptés.
- Écrire `if (majeur == true)` : `if (majeur)` suffit et se lit mieux.

## À retenir

- Seulement `true` ou `false`.
- Résultat d'une comparaison.
