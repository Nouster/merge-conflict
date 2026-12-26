---
mot: "PART"
titre: "Partie"
niveau: 1
voir_aussi: ["TARGET", "WRAP", "LAYER"]
docs:
  - titre: "Refactoring.Guru – Composite"
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "Le composite traite une partie et un groupe de la même façon."
    reponse: vrai
    explication: "Ils ont la même interface."
    phrase: "Partie et tout partagent une interface."
  - affirmation: "Le client doit distinguer partie et groupe."
    reponse: faux
    explication: "C'est ce que le patron évite."
    phrase: "Créer des cycles de parties."
---

## Définition

Dans le composite, une **partie** est un élément **contenu dans un tout**, traité comme lui.

## Analogie

Une pièce d'une armée, elle-même faite d'unités.

## En Java

```java
interface Item { int price(); }
record Bolt(int price) implements Item { }   // une partie
record Kit(java.util.List<Item> parts) implements Item {
    public int price() { return parts.stream().mapToInt(Item::price).sum(); }
}
```

## Pièges courants

- Créer des cycles de parties.
- Donner aux parties des méthodes sans sens.

## À retenir

- Partie et tout partagent une interface.
- Le tout délègue aux parties.
