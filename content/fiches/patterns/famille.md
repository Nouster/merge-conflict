---
mot: FAMILLE
titre: Famille de produits
niveau: 1
voir_aussi: [FABRIQUE, CREATION, CONCRET]
docs:
  - titre: Refactoring.Guru – Fabrique abstraite
    url: https://refactoring.guru/fr/design-patterns/abstract-factory
defis:
  - affirmation: "Avec une fabrique abstraite, on peut mélanger un bouton clair et un menu sombre."
    reponse: faux
    explication: "Chaque fabrique crée une famille assortie."
    phrase: "Une fabrique abstraite crée une famille d'objets assortis."
  - affirmation: "Changer de famille revient à changer de fabrique."
    reponse: vrai
    explication: "Une ligne, et tout le thème change."
    phrase: "Changer de famille revient à changer de fabrique."
---

## Définition

Une **famille** est un groupe d'objets **faits pour aller ensemble** : le bouton, le menu et la fenêtre d'un même thème. La **Fabrique abstraite** les crée tous d'un coup, pour qu'ils restent **assortis**.

## Analogie

Un service de vaisselle : assiettes, tasses et bols du même motif, achetés ensemble.

## En Java

```java
interface Bouton {}
interface Menu {}

interface Theme {   // la fabrique abstraite : une méthode par membre de la famille
    Bouton bouton();
    Menu menu();
}

class ThemeSombre implements Theme {
    public Bouton bouton() { return new Bouton() {}; }
    public Menu menu() { return new Menu() {}; }
}
```

## Pièges courants

- Créer chaque membre avec sa propre fabrique : rien n'empêche de mélanger les familles.
- Utiliser une fabrique abstraite pour un seul type d'objet.

## À retenir

- Une fabrique abstraite crée une famille d'objets assortis.
- Changer de famille revient à changer de fabrique.
