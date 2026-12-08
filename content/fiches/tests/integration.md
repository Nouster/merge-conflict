---
mot: INTEGRATION
titre: Test d'intégration
niveau: 3
voir_aussi: [PYRAMIDE, CONTRAT, ISOLATION]
docs:
  - titre: Martin Fowler – Integration Test
    url: https://martinfowler.com/bliki/IntegrationTest.html
defis:
  - affirmation: "Les tests d'intégration sont moins nombreux que les tests unitaires."
    reponse: vrai
    explication: "Ils sont plus lents."
    phrase: "Moins nombreux que les unitaires."
  - affirmation: "Toutes les règles métier se testent de préférence en intégration."
    reponse: faux
    explication: "C'est lent et un échec est difficile à localiser."
    phrase: "Tester toutes les règles métier en intégration : lent, et un échec est difficile à localiser."
---

## Définition

Un **test d'intégration** vérifie que plusieurs composants **fonctionnent ensemble** : un service et son dépôt, le code et une vraie base de données, deux couches d'une application. Plus lent qu'un test unitaire, il attrape ce que les doublures cachent : mauvais branchement, requête SQL fausse, configuration oubliée. Avec Spring Boot, `@SpringBootTest` démarre l'application pour ce type de test.

## Analogie

Après avoir testé chaque instrument seul, faire répéter tout l'orchestre : c'est là qu'on découvre que la trompette n'est pas accordée comme le piano.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

class Catalogue {
    private final List<String> produits = new ArrayList<>();
    void ajouter(String p) { produits.add(p); }
    boolean existe(String p) { return produits.contains(p); }
}

class Panier {
    private final Catalogue catalogue;
    private final List<String> lignes = new ArrayList<>();

    Panier(Catalogue catalogue) { this.catalogue = catalogue; }

    void ajouter(String produit) {
        if (!catalogue.existe(produit)) throw new IllegalArgumentException(produit);
        lignes.add(produit);
    }

    int taille() { return lignes.size(); }
}

@Tag("integration")
class PanierCatalogueTest {
    @Test
    void lePanierUtiliseLeVraiCatalogue() {
        Catalogue catalogue = new Catalogue();   // le vrai composant, pas une doublure
        catalogue.ajouter("clavier");
        Panier panier = new Panier(catalogue);
        panier.ajouter("clavier");
        assertEquals(1, panier.taille());
    }
}
```

## Pièges courants

- Tester toutes les règles métier en intégration : lent, et un échec est difficile à localiser.
- Partager une base de données entre tests sans la remettre à zéro.
- Lancer les tests d'intégration contre un environnement partagé et instable.

## À retenir

- Vérifie les branchements entre composants réels.
- Moins nombreux que les unitaires.
- Base de test jetable (en mémoire ou conteneur) remise à zéro à chaque test.
