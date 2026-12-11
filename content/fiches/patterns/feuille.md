---
mot: FEUILLE
titre: Feuille (Composite)
niveau: 2
voir_aussi: [COMPOSITE, ITERATEUR, DELEGATION]
docs:
  - titre: Refactoring.Guru – Composite
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "Tester `instanceof Fichier` partout est la bonne façon d'utiliser un Composite."
    reponse: faux
    explication: "On perd l'intérêt du patron."
    phrase: "Tester `instanceof Fichier` partout : on perd l'intérêt du patron."
  - affirmation: "Une feuille partage la même interface que les composites."
    reponse: vrai
    explication: "C'est un élément sans enfant."
    phrase: "Même interface que les composites."
---

## Définition

Dans le patron **Composite**, une **feuille** est un élément **sans enfant** (un fichier), alors qu'un composite en contient (un dossier). Les deux partagent la **même interface** : le code client les traite de la même façon.

## Analogie

Dans un arbre généalogique, une personne sans enfant ; on lui demande son âge comme à n'importe qui.

## En Java

```java
import java.util.List;

interface Element { int taille(); }

record Fichier(int octets) implements Element {          // feuille
    public int taille() { return octets; }
}

record Dossier(List<Element> enfants) implements Element { // composite
    public int taille() { return enfants.stream().mapToInt(Element::taille).sum(); }
}

class Demo {
    public static void main(String[] args) {
        Element racine = new Dossier(List.of(new Fichier(10), new Dossier(List.of(new Fichier(5)))));
        System.out.println(racine.taille());   // 15
    }
}
```

## Pièges courants

- Ajouter `ajouterEnfant()` à l'interface commune : la feuille doit alors lever une exception.
- Tester `instanceof Fichier` partout : on perd l'intérêt du patron.

## À retenir

- Élément sans enfant d'un Composite.
- Même interface que les composites.
