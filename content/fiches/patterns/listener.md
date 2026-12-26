---
mot: "LISTENER"
titre: "Écouteur"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Observer"
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "Un bouton peut avoir plusieurs écouteurs."
    reponse: vrai
    explication: "Chacun est prévenu."
    phrase: "Un écouteur est un observateur."
  - affirmation: "L'écouteur déclenche lui-même le clic."
    reponse: faux
    explication: "Il y réagit."
    phrase: "Oublier de retirer un écouteur."
---

## Définition

Un **écouteur** s'inscrit auprès d'une source pour **réagir à ses événements**.

## Analogie

Une oreille à la porte : elle attend la sonnette.

## En Java

```java
interface Listener { void onEvent(String e); }
class Button {
    Listener listener;
    void click() { if (listener != null) listener.onEvent("click"); }   // prévient
}
```

## Pièges courants

- Oublier de retirer un écouteur.
- Faire un travail long dans l'écouteur.

## À retenir

- Un écouteur est un observateur.
- Il s'abonne à la source.
