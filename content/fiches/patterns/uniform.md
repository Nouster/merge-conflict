---
mot: "UNIFORM"
titre: "Traitement uniforme"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "PUT"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Le client n'a pas à savoir s'il tient une feuille ou un groupe."
    reponse: vrai
    explication: "Il appelle la même méthode."
    phrase: "Une seule interface."
  - affirmation: "Le client doit distinguer feuille et groupe."
    reponse: faux
    explication: "C'est justement évité."
    phrase: "Tester le type de chaque élément avec `instanceof`."
---

## Définition

Le **traitement uniforme** : le client manipule **feuille et groupe de la même façon**.

## Analogie

Peser un colis, qu'il contienne un objet ou d'autres colis.

## En Java

```java
interface Node { int size(); }
record Leaf(int size) implements Node { }
record Group(java.util.List<Node> nodes) implements Node {
    public int size() { return nodes.stream().mapToInt(Node::size).sum(); }   // même appel
}
```

## Pièges courants

- Tester le type de chaque élément avec `instanceof`.
- Forcer des méthodes sans sens sur les feuilles.

## À retenir

- Une seule interface.
- La récursion fait le reste.
