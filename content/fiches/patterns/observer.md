---
mot: "OBSERVER"
titre: "Observer"
niveau: 1
voir_aussi: ["ITERATOR", "HANDLER", "STEP"]
docs:
  - titre: "Refactoring.Guru – Observer"
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "Le sujet n'a pas besoin de connaître la classe de ses abonnés."
    reponse: vrai
    explication: "Il ne voit que leur interface."
    phrase: "Le sujet connaît l'interface, pas les classes."
  - affirmation: "Un abonné oublié est toujours libéré de la mémoire."
    reponse: faux
    explication: "La liste du sujet le retient."
    phrase: "Oublier de désabonner un objet et provoquer une fuite de mémoire."
---

## Définition

L'**Observer** permet à un sujet de **prévenir ses abonnés** quand il change, sans connaître leur classe.

## Analogie

Un abonnement à une chaîne : une notification à chaque vidéo.

## En Java

```java
interface Watcher { void update(int value); }
class Counter {
    private final java.util.List<Watcher> watchers = new java.util.ArrayList<>();
    void subscribe(Watcher w) { watchers.add(w); }
    void set(int v) { watchers.forEach(w -> w.update(v)); }   // prévient tout le monde
}
```

## Pièges courants

- Oublier de désabonner un objet et provoquer une fuite de mémoire.
- Compter sur un ordre précis des notifications.

## À retenir

- Le sujet connaît l'interface, pas les classes.
- On s'abonne et on se désabonne à l'exécution.
