---
mot: "REDUCER"
titre: "Reducer"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Le même état et la même action donnent le même résultat."
    reponse: vrai
    explication: "Testable."
    phrase: "Pur."
  - affirmation: "Un reducer appelle l'API."
    reponse: faux
    explication: "Non."
    phrase: "Modifier l'état en place."
---

## Définition

Un **reducer** calcule **le nouvel état** à partir d'une action.

## Analogie

Une caisse qui met à jour le total.

## En Java

```java
record State2(int count) { }
class Reduce { State2 apply(State2 s, String a) { return a.equals("add") ? new State2(s.count() + 1) : s; } }
```

## Pièges courants

- Modifier l'état en place.
- Effets de bord.

## À retenir

- Pur.
- Nouvel objet.
