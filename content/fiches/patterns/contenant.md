---
mot: CONTENANT
titre: Contenant (composite)
niveau: 2
voir_aussi: [COMPOSITE, ENFANT, FEUILLE]
docs:
  - titre: Refactoring.Guru – Composite
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "Un contenant ne peut contenir que des feuilles."
    reponse: faux
    explication: "Il peut contenir d'autres contenants."
    phrase: "Un contenant peut contenir des feuilles et d'autres contenants."
  - affirmation: "Le contenant délègue le travail à ses enfants."
    reponse: vrai
    explication: "Puis il combine leurs résultats."
    phrase: "Le contenant délègue le travail à ses enfants."
---

## Définition

Dans le Composite, le **contenant** (le composite) **garde d'autres éléments** : un dossier, un groupe de formes, un panier de lots. Il peut contenir des feuilles comme d'autres contenants, et **délègue** le travail à ses enfants.

## Analogie

Un carton de déménagement : il contient des objets, ou d'autres cartons plus petits.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

interface Article { double prix(); }

record Produit(double prix) implements Article {}

class Lot implements Article {   // le contenant
    private final List<Article> contenu = new ArrayList<>();
    void ajouter(Article a) { contenu.add(a); }   // produit ou autre lot
    public double prix() {
        return contenu.stream().mapToDouble(Article::prix).sum();   // délègue aux enfants
    }
}
```

## Pièges courants

- Interdire qu'un contenant en contienne un autre : on perd l'arbre.
- Exposer la liste interne du contenant : n'importe qui peut la modifier.

## À retenir

- Un contenant peut contenir des feuilles et d'autres contenants.
- Le contenant délègue le travail à ses enfants.
