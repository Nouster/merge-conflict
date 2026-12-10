---
mot: OIGNON
titre: Architecture en oignon
niveau: 3
voir_aussi: [HEXAGONALE, COEUR, INVERSION, ARCHITECTURE]
docs:
  - titre: Jeffrey Palermo – The Onion Architecture
    url: https://jeffreypalermo.com/2008/07/the-onion-architecture-part-1/
defis:
  - affirmation: "Dans l'architecture en oignon, le domaine dépend de la base de données."
    reponse: faux
    explication: "Toutes les dépendances pointent vers le centre."
    phrase: "Toutes les dépendances pointent vers le centre."
  - affirmation: "Architecture en oignon, hexagonale et « clean » partagent la même règle de dépendance."
    reponse: vrai
    explication: "Tout dépend du domaine, au centre."
    phrase: "Oignon, hexagonale et clean partagent la même règle de dépendance."
---

## Définition

L'architecture en **oignon** range le code en **cercles** : le domaine au centre, puis les services applicatifs, puis l'infrastructure (base, web) à l'extérieur. Règle unique : **les dépendances pointent vers le centre**. C'est une variante de l'hexagonale.

## Analogie

Un oignon : on peut peler les couches extérieures sans abîmer le cœur.

## En Java

```java
// Centre : le domaine, sans aucun import technique
record Commande(long id, double total) {}
interface Commandes { void ajouter(Commande c); }

// Cercle du milieu : un service applicatif, qui ne connaît que le centre
class PasserCommande {
    private final Commandes commandes;
    PasserCommande(Commandes c) { this.commandes = c; }
    void executer(long id, double total) { commandes.ajouter(new Commande(id, total)); }
}

// Cercle extérieur : l'infrastructure dépend du centre
class CommandesSql implements Commandes {
    public void ajouter(Commande c) { System.out.println("INSERT " + c); }
}
```

## Pièges courants

- Importer une classe technique (JDBC, HTTP) dans le domaine : la règle est cassée.
- Multiplier les cercles sans rôle clair.

## À retenir

- Toutes les dépendances pointent vers le centre.
- Oignon, hexagonale et clean partagent la même règle de dépendance.
