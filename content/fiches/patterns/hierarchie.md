---
mot: HIERARCHIE
titre: Hiérarchie d'objets
niveau: 2
voir_aussi: [COMPOSITE, NOEUD, ENFANT]
docs:
  - titre: Refactoring.Guru – Composite
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "Le Composite sert à représenter n'importe quelle liste d'objets."
    reponse: faux
    explication: "Il sert aux structures en arbre : des parties dans des parties."
    phrase: "Une hiérarchie d'objets est une structure en arbre."
  - affirmation: "Dossiers et menus imbriqués sont des hiérarchies d'objets."
    reponse: vrai
    explication: "Chaque élément peut en contenir d'autres."
    phrase: "Dossiers et menus imbriqués sont des hiérarchies d'objets."
---

## Définition

Une **hiérarchie** d'objets est une structure **en arbre** : des éléments qui contiennent d'autres éléments, sur plusieurs niveaux. Le Composite la représente pour qu'on traite **un élément seul et un groupe** de la même façon.

## Analogie

Un organigramme : la direction, ses services, leurs équipes, leurs membres.

## En Java

```java
import java.util.List;

interface Employe { double salaires(); }

record Salarie(double salaire) implements Employe {
    public double salaires() { return salaire; }
}

record Service(List<Employe> membres) implements Employe {   // un service peut contenir des services
    public double salaires() { return membres.stream().mapToDouble(Employe::salaires).sum(); }
}
```

## Pièges courants

- Utiliser un Composite pour une simple liste à un seul niveau.
- Confondre cette hiérarchie d'objets (qui contient qui) avec une hiérarchie de classes (qui hérite de qui).

## À retenir

- Une hiérarchie d'objets est une structure en arbre.
- Dossiers et menus imbriqués sont des hiérarchies d'objets.
