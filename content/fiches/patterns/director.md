---
mot: "DIRECTOR"
titre: "Directeur"
niveau: 1
voir_aussi: ["CREATOR", "SINGLETON", "EAGER"]
docs:
  - titre: "Refactoring.Guru – Builder"
    url: https://refactoring.guru/fr/design-patterns/builder
defis:
  - affirmation: "Le même directeur peut piloter plusieurs monteurs."
    reponse: vrai
    explication: "Il n'utilise que leur interface."
    phrase: "Le directeur fixe la recette."
  - affirmation: "Le directeur fabrique lui-même chaque pièce."
    reponse: faux
    explication: "Le monteur le fait."
    phrase: "Croire le directeur obligatoire."
---

## Définition

Dans le patron Builder, le **directeur** **ordonne les étapes** de construction.

## Analogie

Le chef de chantier qui suit le planning.

## En Java

```java
interface Builder { void walls(); void roof(); }
class Director {
    void build(Builder b) { b.walls(); b.roof(); }   // fixe l'ordre
}
```

## Pièges courants

- Croire le directeur obligatoire.
- Lui donner la construction concrète.

## À retenir

- Le directeur fixe la recette.
- Le monteur construit.
