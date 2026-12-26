---
mot: "SEALED"
titre: "sealed"
niveau: 1
voir_aussi: ["ENUM", "SCOPE", "VOID"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Le compilateur connaît tous les sous-types d'un type `sealed`."
    reponse: vrai
    explication: "Il peut vérifier un `switch`."
    phrase: "La liste des sous-types est connue."
  - affirmation: "Un type `sealed` peut être étendu par n'importe qui."
    reponse: faux
    explication: "Seuls les types autorisés."
    phrase: "Sceller une hiérarchie qui doit rester ouverte."
---

## Définition

`sealed` limite les **sous-types autorisés** d'une classe ou interface.

## Analogie

Un club à liste d'invités fermée.

## En Java

```java
sealed interface Shape permits Circle, Square { }
record Circle(double r) implements Shape { }
record Square(double s) implements Shape { }   // liste fermée
```

## Pièges courants

- Sceller une hiérarchie qui doit rester ouverte.
- Oublier de lister un sous-type.

## À retenir

- La liste des sous-types est connue.
- Le `switch` peut être exhaustif.
