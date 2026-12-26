---
mot: "DECORATOR"
titre: "Decorator"
niveau: 1
voir_aussi: ["TARGET", "WRAP", "LAYER"]
docs:
  - titre: "Refactoring.Guru – Decorator"
    url: https://refactoring.guru/fr/design-patterns/decorator
defis:
  - affirmation: "Un décorateur garde l'interface de l'objet qu'il enveloppe."
    reponse: vrai
    explication: "On peut les empiler."
    phrase: "Même interface que l'objet."
  - affirmation: "Un décorateur modifie la classe d'origine."
    reponse: faux
    explication: "Il l'enveloppe."
    phrase: "Empiler des couches impossibles à déboguer."
---

## Définition

Le **Decorator** **ajoute un comportement** en enveloppant un objet de **même interface**.

## Analogie

Ajouter des garnitures sur une glace.

## En Java

```java
interface Coffee { int price(); }
record Milk(Coffee base) implements Coffee {
    public int price() { return base.price() + 1; }   // ajoute sans modifier
}
```

## Pièges courants

- Empiler des couches impossibles à déboguer.
- Dépendre de l'ordre sans le dire.

## À retenir

- Même interface que l'objet.
- On combine à volonté.
