---
mot: ENFANT
titre: Enfant (nœud)
niveau: 2
voir_aussi: [NOEUD, COMPOSITE, FEUILLE]
docs:
  - titre: Refactoring.Guru – Composite
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "Un enfant ne peut pas avoir lui-même d'enfants."
    reponse: faux
    explication: "Un enfant composite en a ; seule une feuille n'en a pas."
    phrase: "Un enfant est un nœud contenu par un autre."
  - affirmation: "Dans l'arbre de `(2 + 3) * 4`, le `+` est un enfant du `*`."
    reponse: vrai
    explication: "Le `*` est la racine."
    phrase: "Dans `(2 + 3) * 4`, le `+` est un enfant du `*`."
---

## Définition

Un **enfant** est un nœud **contenu** par un autre nœud, son parent. Dans un Composite, les enfants d'un dossier sont ses fichiers et sous-dossiers. Un enfant peut être une feuille ou un composite qui a ses propres enfants.

## Analogie

Les poupées russes : chaque poupée est l'enfant de celle qui la contient, et peut en contenir une autre.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Menu {
    final String nom;
    final List<Menu> enfants = new ArrayList<>();   // sous-menus
    Menu(String nom) { this.nom = nom; }
    Menu ajouter(Menu enfant) { enfants.add(enfant); return this; }
}

class Barre {
    static Menu fichier() {
        return new Menu("Fichier").ajouter(new Menu("Ouvrir")).ajouter(new Menu("Récents"));
    }
}
```

## Pièges courants

- Croire qu'un enfant est forcément une feuille.
- Ajouter un nœud comme enfant de lui-même : l'arbre devient un cycle.

## À retenir

- Un enfant est un nœud contenu par un autre.
- Dans `(2 + 3) * 4`, le `+` est un enfant du `*`.
