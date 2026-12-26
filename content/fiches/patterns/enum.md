---
mot: "ENUM"
titre: "Enum"
niveau: 1
voir_aussi: ["SCOPE", "VOID", "OBJECT"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une enum Java peut déclarer des champs et des méthodes."
    reponse: vrai
    explication: "C'est une classe particulière."
    phrase: "Les valeurs sont connues à la compilation."
  - affirmation: "On peut créer une nouvelle valeur avec `new`."
    reponse: faux
    explication: "Les constantes sont fixées dans la déclaration."
    phrase: "Comparer des chaînes `\"RED\"` au lieu des constantes."
---

## Définition

Une **enum** est un type dont les valeurs forment une **liste fermée de constantes**, vérifiée par le compilateur.

## Analogie

Les jours de la semaine : il n'y en aura pas un huitième.

## En Java

```java
enum Color { RED, GREEN, BLUE }   // trois valeurs, pas une de plus
class Paint {
    Color color = Color.RED;
}
```

## Pièges courants

- Comparer des chaînes `"RED"` au lieu des constantes.
- S'appuyer sur `ordinal()` pour stocker une valeur.

## À retenir

- Les valeurs sont connues à la compilation.
- Une enum peut avoir des méthodes.
