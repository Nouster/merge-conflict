---
mot: "LOOSE"
titre: "Couplage faible"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un couplage faible facilite les tests."
    reponse: vrai
    explication: "On remplace la dépendance par un faux."
    phrase: "On dépend d'une interface."
  - affirmation: "Le couplage faible signifie aucune dépendance."
    reponse: faux
    explication: "Il les limite."
    phrase: "Ajouter des interfaces partout sans raison."
---

## Définition

Un **couplage faible** : deux parties se connaissent **le moins possible**, souvent par une interface.

## Analogie

Une prise standard : n'importe quel appareil se branche.

## En Java

```java
interface Sender { void send(String text); }
class Alert {
    private final Sender sender;            // interface, pas une classe précise
    Alert(Sender sender) { this.sender = sender; }
}
```

## Pièges courants

- Ajouter des interfaces partout sans raison.
- Instancier les dépendances dans la classe.

## À retenir

- On dépend d'une interface.
- La dépendance vient de l'extérieur.
