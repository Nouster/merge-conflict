---
mot: "BOATANCHOR"
titre: "Ancre de bateau"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Ce qui ne sert pas coûte en maintenance."
    reponse: vrai
    explication: "Et embrouille."
    phrase: "Supprimer."
  - affirmation: "Le code inutile est gratuit."
    reponse: faux
    explication: "Il coûte."
    phrase: "Le garder à cause du coût payé."
---

## Définition

L'**ancre de bateau** : un élément **inutile conservé** « au cas où ».

## Analogie

Une ancre gardée dans un appartement.

## En Java

```java
class Legacy {
    void unusedForYears() { }   // ancre : à supprimer
}
```

## Pièges courants

- Le garder à cause du coût payé.
- Ne pas vérifier les appelants.

## À retenir

- Supprimer.
- Le gestionnaire de versions garde.
