---
mot: "MIDDLEMAN"
titre: "Intermédiaire"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une classe qui ne fait que relayer peut être retirée."
    reponse: vrai
    explication: "Pour parler direct."
    phrase: "Si tout est relais, on l'enlève."
  - affirmation: "Tout intermédiaire est nuisible."
    reponse: faux
    explication: "Certains ajoutent un rôle."
    phrase: "Ajouter des relais partout."
---

## Définition

L'**intermédiaire inutile** : une classe qui **ne fait que relayer**.

## Analogie

Un standardiste qui répète tout mot pour mot.

## En Java

```java
class Person { Dept dept = new Dept(); String manager() { return dept.manager(); } }   // relais
class Dept { String manager() { return "Sam"; } }
```

## Pièges courants

- Ajouter des relais partout.
- Supprimer un proxy utile.

## À retenir

- Si tout est relais, on l'enlève.
- Un peu de délégation est saine.
