---
mot: "CLASS"
titre: "Classe"
niveau: 1
voir_aussi: ["ENUM", "SCOPE", "VOID"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une classe peut produire de nombreux objets."
    reponse: vrai
    explication: "Chacun avec son état."
    phrase: "Une classe, des objets."
  - affirmation: "Une classe n'a qu'un objet possible."
    reponse: faux
    explication: "Sauf choix explicite."
    phrase: "La confondre avec l'objet."
---

## Définition

Une **classe** est le **modèle** qui définit champs et méthodes d'objets.

## Analogie

Le moule d'un gâteau.

## En Java

```java
class Cake {
    String flavor;
    void bake() { }   // tous les gâteaux savent cuire
}
```

## Pièges courants

- La confondre avec l'objet.
- La charger de tout.

## À retenir

- Une classe, des objets.
- Elle se compile en bytecode.
