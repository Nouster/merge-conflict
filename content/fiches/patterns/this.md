---
mot: "THIS"
titre: "this"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Publier `this` avant la fin du constructeur expose un objet incomplet."
    reponse: vrai
    explication: "Autres threads."
    phrase: "Instance."
  - affirmation: "`this` existe dans une méthode statique."
    reponse: faux
    explication: "Non."
    phrase: "Le publier dans le constructeur."
---

## Définition

`this` désigne **l'objet courant**.

## Analogie

Dire « moi ».

## En Java

```java
class Node2 { Node2 self() { return this; } }
```

## Pièges courants

- Le publier dans le constructeur.
- L'utiliser en statique.

## À retenir

- Instance.
- Chaînage.
