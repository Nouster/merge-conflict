---
mot: NOEUD
titre: Nœud
niveau: 2
voir_aussi: [COMPOSITE, FEUILLE, ENFANT, HIERARCHIE]
docs:
  - titre: Refactoring.Guru – Composite
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "Dans un arbre, seuls les nœuds qui ont des enfants sont des nœuds."
    reponse: faux
    explication: "Les feuilles sont aussi des nœuds."
    phrase: "Feuilles et composites sont tous des nœuds."
  - affirmation: "Dans l'arbre de `2 + 3`, le `+` est un nœud qui a deux enfants."
    reponse: vrai
    explication: "Les nombres sont des feuilles."
    phrase: "Dans l'arbre de `2 + 3`, le `+` est un nœud à deux enfants."
---

## Définition

Un **nœud** est un **élément d'un arbre** d'objets. Il peut être une **feuille** (sans enfant, comme un fichier) ou un **composite** qui contient d'autres nœuds (comme un dossier). Dans le patron Composite, tous les nœuds ont la même interface.

## Analogie

Un arbre généalogique : chaque personne est un nœud, qu'elle ait des enfants ou non.

## En Java

```java
import java.util.List;

interface Noeud { int valeur(); }

record Nombre(int n) implements Noeud {          // feuille
    public int valeur() { return n; }
}
record Somme(List<Noeud> enfants) implements Noeud {   // nœud avec enfants
    public int valeur() { return enfants.stream().mapToInt(Noeud::valeur).sum(); }
}
```

## Pièges courants

- Croire qu'une feuille n'est pas un nœud.
- Donner aux feuilles et aux composites des interfaces différentes.

## À retenir

- Feuilles et composites sont tous des nœuds.
- Dans l'arbre de `2 + 3`, le `+` est un nœud à deux enfants.
