---
mot: "ROBUST"
titre: "Robuste"
niveau: 2
voir_aussi: ["EXPLICIT", "POSTEL", "HOLLYWOOD"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Robuste ne veut pas dire silencieux."
    reponse: vrai
    explication: "On signale."
    phrase: "Valider."
  - affirmation: "Un code robuste ignore toutes les erreurs."
    reponse: faux
    explication: "Il les gère."
    phrase: "Avaler toutes les erreurs."
---

## Définition

Un code **robuste** **reste correct** face à l'inattendu.

## Analogie

Une table qui ne bascule pas.

## En Java

```java
class Parse {
    int orZero(String s) { try { return Integer.parseInt(s); } catch (NumberFormatException e) { return 0; } }   // gère
}
```

## Pièges courants

- Avaler toutes les erreurs.
- Supposer des entrées propres.

## À retenir

- Valider.
- Gérer les cas limites.
