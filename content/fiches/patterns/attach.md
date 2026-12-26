---
mot: "ATTACH"
titre: "Abonner"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Observer"
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "Un observateur doit être attaché pour être prévenu."
    reponse: vrai
    explication: "Le sujet ne connaît que sa liste."
    phrase: "`attach` abonne."
  - affirmation: "`attach` envoie la notification."
    reponse: faux
    explication: "Il inscrit."
    phrase: "Inscrire deux fois le même observateur."
---

## Définition

`attach` **inscrit un observateur** auprès d'un sujet.

## Analogie

S'abonner à une lettre d'information.

## En Java

```java
interface Observer { void update(); }
class Subject {
    private final java.util.List<Observer> list = new java.util.ArrayList<>();
    void attach(Observer o) { list.add(o); }   // inscription
}
```

## Pièges courants

- Inscrire deux fois le même observateur.
- Oublier `detach`.

## À retenir

- `attach` abonne.
- `detach` désabonne.
