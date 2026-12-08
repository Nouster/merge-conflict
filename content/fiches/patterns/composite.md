---
mot: COMPOSITE
titre: Composite
niveau: 2
voir_aussi: [ITERATEUR, VISITEUR, DECORATEUR]
docs:
  - titre: Refactoring.Guru – Composite
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "Mettre `ajouter()` dans l'interface commune ne gêne pas les feuilles."
    reponse: faux
    explication: "Une feuille doit alors lever une exception."
    phrase: "Mettre `ajouter()` dans l'interface commune : une feuille doit alors lever une exception."
  - affirmation: "Dans un Composite, les opérations se propagent récursivement aux enfants."
    reponse: vrai
    explication: "Feuilles et groupes répondent de la même façon."
    phrase: "Les opérations se propagent récursivement."
---

## Définition

Le **Composite** organise des objets en **arbre** et permet de traiter **de la même façon** un élément seul (une feuille) et un groupe (un nœud qui contient d'autres éléments). Un dossier contient des fichiers et d'autres dossiers ; calculer sa taille revient à additionner celle de ses enfants.

## Analogie

Une armée : un ordre donné à une division est transmis aux brigades, puis aux régiments, jusqu'à chaque soldat. On donne l'ordre de la même façon à un soldat ou à toute l'armée.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

interface Element {
    long taille();
}

record FichierSimple(String nom, long octets) implements Element {
    public long taille() { return octets; }
}

class Dossier implements Element {
    private final List<Element> enfants = new ArrayList<>();

    Dossier ajouter(Element e) {
        enfants.add(e);
        return this;
    }

    public long taille() {
        return enfants.stream().mapToLong(Element::taille).sum(); // même appel pour tous
    }
}

// new Dossier().ajouter(new FichierSimple("a.txt", 10))
//              .ajouter(new Dossier().ajouter(new FichierSimple("b.txt", 5))).taille(); → 15
```

## Pièges courants

- Mettre `ajouter()` dans l'interface commune : une feuille doit alors lever une exception.
- Créer des cycles (un dossier qui se contient) : récursion infinie.
- Utiliser un Composite pour une structure qui n'est pas un arbre.

## À retenir

- Feuilles et groupes partagent une interface.
- Les opérations se propagent récursivement.
- Idéal pour les arbres : fichiers, menus, interfaces graphiques.
