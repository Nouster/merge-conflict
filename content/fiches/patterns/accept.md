---
mot: "ACCEPT"
titre: "accept"
niveau: 2
voir_aussi: ["ORIGIN", "PREDICATE", "PARSER"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "`accept` permet de choisir la bonne méthode du visiteur."
    reponse: vrai
    explication: "Grâce à `this`."
    phrase: "Il renvoie vers `visit`."
  - affirmation: "`accept` contient l'opération métier."
    reponse: faux
    explication: "Elle est dans le visiteur."
    phrase: "Mettre la logique dans `accept`."
---

## Définition

`accept` est la méthode de l'**élément** qui **reçoit un visiteur** et l'appelle.

## Analogie

Ouvrir la porte à un inspecteur.

## En Java

```java
interface Visitor { void visit(File f); }
class File { void accept(Visitor v) { v.visit(this); } }   // double dispatch
```

## Pièges courants

- Mettre la logique dans `accept`.
- Oublier un type d'élément.

## À retenir

- Il renvoie vers `visit`.
- Le type réel est connu.
