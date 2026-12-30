---
mot: "SUBSCRIBER"
titre: "Abonné"
niveau: 1
voir_aussi: ["PATTERN", "CLASS"]
docs:
  - titre: "Refactoring.Guru – Observer"
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "Un abonné peut se désabonner à tout moment."
    reponse: vrai
    explication: "Il ne reçoit plus rien."
    phrase: "L'abonné s'inscrit."
  - affirmation: "Un abonné va chercher l'émetteur à chaque fois."
    reponse: faux
    explication: "On le prévient."
    phrase: "Oublier de se désabonner."
---

## Définition

Un **abonné** est un objet qui **s'inscrit pour être prévenu** des nouveautés.

## Analogie

Le lecteur d'un journal livré chaque matin.

## En Java

```java
interface Subscriber { void onMessage(String message); }
class Reader implements Subscriber {
    public void onMessage(String m) { System.out.println(m); }   // réagit
}
```

## Pièges courants

- Oublier de se désabonner.
- Supposer un ordre de réception.

## À retenir

- L'abonné s'inscrit.
- La source ne connaît que son interface.
