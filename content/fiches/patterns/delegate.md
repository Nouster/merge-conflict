---
mot: "DELEGATE"
titre: "Déléguer"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "La délégation réutilise du code sans héritage."
    reponse: vrai
    explication: "Par un champ."
    phrase: "Composer et déléguer."
  - affirmation: "Déléguer impose d'hériter de l'autre classe."
    reponse: faux
    explication: "On le contient."
    phrase: "Déléguer tout et ne rien ajouter."
---

## Définition

**Déléguer**, c'est **confier une tâche à un autre objet** au lieu de la faire soi-même.

## Analogie

Un chef qui confie la comptabilité à un spécialiste.

## En Java

```java
class Printer { void print(String s) { } }
class Report {
    private final Printer printer = new Printer();
    void show() { printer.print("x"); }   // délègue
}
```

## Pièges courants

- Déléguer tout et ne rien ajouter.
- Exposer l'objet délégué à tous.

## À retenir

- Composer et déléguer.
- Alternative à l'héritage.
