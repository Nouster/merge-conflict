---
mot: "DIVERGENT"
titre: "Changement divergent"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Plusieurs causes de modification dans une classe signalent ce smell."
    reponse: vrai
    explication: "Séparer."
    phrase: "Une raison par classe."
  - affirmation: "C'est la même chose que la chirurgie au fusil."
    reponse: faux
    explication: "C'est l'inverse."
    phrase: "La laisser grossir."
---

## Définition

Le **changement divergent** : une classe **modifiée pour des raisons variées**.

## Analogie

Un couteau suisse qu'on répare pour chaque lame.

## En Java

```java
class Report {
    void format() { }   // change pour la mise en page
    void query() { }    // change pour la base
}
```

## Pièges courants

- La laisser grossir.
- Découper au hasard.

## À retenir

- Une raison par classe.
- Extraire.
