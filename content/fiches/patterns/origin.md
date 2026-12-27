---
mot: "ORIGIN"
titre: "Originator"
niveau: 2
voir_aussi: ["ACCEPT", "PREDICATE", "PARSER"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "Seul l'originator lit le contenu du memento."
    reponse: vrai
    explication: "L'encapsulation est préservée."
    phrase: "Lui seul connaît l'état."
  - affirmation: "Le gardien modifie le memento."
    reponse: faux
    explication: "Il le conserve."
    phrase: "Laisser d'autres lire l'état interne."
---

## Définition

L'**originator** du Memento **crée les sauvegardes** de son état et s'en restaure ; `origin` désigne la source.

## Analogie

L'auteur qui photographie son brouillon.

## En Java

```java
record Memento(String text) { }
class Editor {
    private String text = "";
    Memento save() { return new Memento(text); }   // l'originator
    void restore(Memento m) { text = m.text(); }
}
```

## Pièges courants

- Laisser d'autres lire l'état interne.
- Sauver trop souvent de gros états.

## À retenir

- Lui seul connaît l'état.
- Le gardien ne lit pas.
