---
mot: "FOLD"
titre: "Pli"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Appliquer les événements dans l'ordre reconstruit l'état."
    reponse: vrai
    explication: "Fonction pure."
    phrase: "Fonction pure."
  - affirmation: "Un pli modifie les événements."
    reponse: faux
    explication: "Il les lit."
    phrase: "Faire des effets dans la fonction."
---

## Définition

Un **pli** (fold) **réduit une liste** en une seule valeur d'état.

## Analogie

Additionner des tickets un à un.

## En Java

```java
class Fold { int sum(java.util.List<Integer> xs) { return xs.stream().reduce(0, Integer::sum); } }
```

## Pièges courants

- Faire des effets dans la fonction.
- Perdre l'ordre.

## À retenir

- Fonction pure.
- Ordre respecté.
