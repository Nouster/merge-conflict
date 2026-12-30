---
mot: "PUBLISH"
titre: "Publier"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Observer"
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "Publier un message ne renvoie pas de réponse à attendre."
    reponse: vrai
    explication: "L'émetteur continue."
    phrase: "L'émetteur ignore les abonnés."
  - affirmation: "L'émetteur doit connaître chaque abonné."
    reponse: faux
    explication: "Le bus les gère."
    phrase: "Supposer qu'un abonné a bien traité le message."
---

## Définition

**Publier**, c'est **émettre un message** à un intermédiaire sans savoir qui le recevra.

## Analogie

Afficher une annonce sur un panneau.

## En Java

```java
class Bus {
    java.util.List<java.util.function.Consumer<String>> subscribers = new java.util.ArrayList<>();
    void publish(String e) { subscribers.forEach(s -> s.accept(e)); }   // émet
}
```

## Pièges courants

- Supposer qu'un abonné a bien traité le message.
- Publier des objets modifiables.

## À retenir

- L'émetteur ignore les abonnés.
- Un intermédiaire distribue.
