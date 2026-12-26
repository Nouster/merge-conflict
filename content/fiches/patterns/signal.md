---
mot: "SIGNAL"
titre: "Signal"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Observer"
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "Changer un signal relance ce qui le lit."
    reponse: vrai
    explication: "Automatiquement."
    phrase: "Un signal relie une valeur à ses usages."
  - affirmation: "Un signal ne prévient jamais personne."
    reponse: faux
    explication: "C'est son rôle."
    phrase: "Créer des dépendances en boucle."
---

## Définition

Un **signal** est une **valeur réactive** : ses lecteurs sont prévenus quand elle change.

## Analogie

Un tableau d'affichage qui se met à jour seul.

## En Java

```java
class Signal {
    private int value;
    java.util.List<Runnable> readers = new java.util.ArrayList<>();
    void set(int v) { value = v; readers.forEach(Runnable::run); }   // prévient
}
```

## Pièges courants

- Créer des dépendances en boucle.
- Faire des effets lourds à chaque lecture.

## À retenir

- Un signal relie une valeur à ses usages.
- C'est une forme d'observateur.
