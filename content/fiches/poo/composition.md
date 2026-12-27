---
mot: COMPOSITION
titre: Composition
niveau: 3
voir_aussi: [AGREGATION, INHERITANCE, DELEGATION, COUPLAGE]
docs:
  - titre: Wikipédia – Object composition
    url: https://en.wikipedia.org/wiki/Object_composition
defis:
  - affirmation: "Hériter pour réutiliser du code alors que la relation est « a un » est une erreur : c'est de la composition."
    reponse: vrai
    explication: "L'héritage exprime « est un »."
    phrase: "Utiliser l'héritage pour réutiliser du code alors que la relation est « a un » : c'est un cas de composition."
  - affirmation: "Dans une composition, la partie survit à la disparition du tout."
    reponse: faux
    explication: "Elle meurt avec lui ; c'est l'agrégation où elle survit."
    phrase: "Différence avec l'agrégation : ici, la partie ne survit pas au tout."
---

## Définition

La composition est une relation « **a un** » forte : un objet est **constitué** d'autres objets qu'il crée et possède. Les parties n'ont pas d'existence propre : elles **naissent et meurent avec le tout**. En UML, on la dessine avec un losange **plein**.

## Analogie

Une maison et ses pièces : si on démolit la maison, les pièces disparaissent avec elle.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class LigneCommande {
    final String produit;
    final int quantite;
    LigneCommande(String produit, int quantite) {
        this.produit = produit;
        this.quantite = quantite;
    }
}

class Commande {
    // Les lignes sont créées par la commande et n'existent qu'à travers elle
    private final List<LigneCommande> lignes = new ArrayList<>();

    void ajouter(String produit, int quantite) {
        lignes.add(new LigneCommande(produit, quantite));
    }

    int nombreArticles() {
        return lignes.stream().mapToInt(l -> l.quantite).sum();
    }
}
```

## Pièges courants

- Exposer la liste interne (`getLignes()` qui renvoie la vraie liste) : n'importe qui peut la modifier. Renvoyer une copie ou `List.copyOf(...)`.
- Utiliser l'héritage pour réutiliser du code alors que la relation est « a un » : c'est un cas de composition.

## À retenir

- « A un » + cycle de vie commun = composition (losange plein).
- « Préférer la composition à l'héritage » (Gang of Four, 1994).
- Différence avec l'agrégation : ici, la partie ne survit pas au tout.
