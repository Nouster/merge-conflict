---
mot: FACADE
titre: Façade
niveau: 2
voir_aussi: [ADAPTATEUR, PROXY, MEDIATEUR]
docs:
  - titre: Refactoring.Guru – Façade
    url: https://refactoring.guru/fr/design-patterns/facade
defis:
  - affirmation: "Derrière une façade, le sous-système reste accessible."
    reponse: vrai
    explication: "Pour les usages avancés."
    phrase: "Le sous-système reste accessible."
  - affirmation: "La façade réimplémente la logique du sous-système."
    reponse: faux
    explication: "Elle orchestre, elle ne réimplémente pas."
    phrase: "Elle orchestre, elle ne réimplémente pas."
---

## Définition

La **Façade** offre une **interface simple** devant un sous-système compliqué. Le client appelle une méthode claire ; la façade orchestre les nombreuses classes derrière. Elle ne retire rien : les classes du sous-système restent accessibles à qui en a besoin.

## Analogie

La réception d'un hôtel : on demande « un taxi pour 8 h », et la réception s'occupe d'appeler la compagnie, de réserver et de vous réveiller.

## En Java

```java
class Stock {
    boolean disponible(String produit) { return true; }
    void reserver(String produit) { }
}

class Paiement {
    boolean debiter(String client, double montant) { return montant > 0; }
}

class Expedition {
    String planifier(String produit, String client) { return "colis-42"; }
}

// La façade : un seul appel pour passer commande
class Boutique {
    private final Stock stock = new Stock();
    private final Paiement paiement = new Paiement();
    private final Expedition expedition = new Expedition();

    String commander(String client, String produit, double prix) {
        if (!stock.disponible(produit)) throw new IllegalStateException("rupture");
        if (!paiement.debiter(client, prix)) throw new IllegalStateException("paiement refusé");
        stock.reserver(produit);
        return expedition.planifier(produit, client);
    }
}
```

## Pièges courants

- Transformer la façade en « classe Dieu » qui contient toute la logique.
- Cacher totalement le sous-système et empêcher les usages avancés.
- Confondre avec l'Adaptateur : la façade simplifie, l'adaptateur traduit.

## À retenir

- Une porte d'entrée simple devant un ensemble complexe.
- Elle orchestre, elle ne réimplémente pas.
- Le sous-système reste accessible.
