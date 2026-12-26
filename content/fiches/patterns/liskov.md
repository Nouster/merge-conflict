---
mot: "LISKOV"
titre: "Liskov"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un sous-type qui refuse une opération héritée viole ce principe."
    reponse: vrai
    explication: "Le contrat est rompu."
    phrase: "Un sous-type respecte le contrat."
  - affirmation: "Le principe autorise une sous-classe à changer le contrat à sa guise."
    reponse: faux
    explication: "Elle doit le respecter."
    phrase: "Redéfinir une méthode pour lever `UnsupportedOperationException`."
---

## Définition

Le **principe de Liskov** : un sous-type doit pouvoir **remplacer son type de base** sans casser le programme.

## Analogie

Une pièce de rechange qui doit se monter comme l'originale.

## En Java

```java
class Bird { void eat() { } }
class Penguin extends Bird { }   // reste un Bird valable
class Zoo { void feed(Bird b) { b.eat(); } }
```

## Pièges courants

- Redéfinir une méthode pour lever `UnsupportedOperationException`.
- Modéliser « carré est un rectangle » avec des setters.

## À retenir

- Un sous-type respecte le contrat.
- Il ne doit pas surprendre.
