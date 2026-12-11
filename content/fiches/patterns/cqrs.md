---
mot: CQRS
titre: CQRS
niveau: 3
voir_aussi: [REPOSITORY, COMMANDE, ARCHITECTURE]
docs:
  - titre: Martin Fowler – CQRS
    url: https://martinfowler.com/bliki/CQRS.html
defis:
  - affirmation: "CQRS n'impose pas deux bases de données."
    reponse: vrai
    explication: "On peut séparer les modèles sur une seule base."
    phrase: "Croire qu'il impose deux bases de données : on peut séparer les modèles sur une seule base."
  - affirmation: "CQRS convient bien à une application CRUD simple."
    reponse: faux
    explication: "Deux modèles à maintenir pour rien."
    phrase: "L'appliquer à une application CRUD simple : deux modèles à maintenir pour rien."
---

## Définition

**CQRS** (*Command Query Responsibility Segregation*) **sépare l'écriture et la lecture** : des commandes modifient l'état, des requêtes le lisent, chacune avec son propre modèle. La lecture peut alors être optimisée pour l'affichage, sans compliquer les règles métier.

## Analogie

Dans une banque, le guichet qui enregistre les opérations et le relevé de compte qu'on consulte : deux usages, deux organisations différentes.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

record CommandeLigne(String client, int montant) {}

class CommandeService {               // écriture : les règles métier
    private final List<CommandeLigne> stock;
    CommandeService(List<CommandeLigne> stock) { this.stock = stock; }
    void passer(String client, int montant) {
        if (montant <= 0) throw new IllegalArgumentException("montant");
        stock.add(new CommandeLigne(client, montant));
    }
}

class CommandeQuery {                 // lecture : ce dont l'écran a besoin
    private final List<CommandeLigne> stock;
    CommandeQuery(List<CommandeLigne> stock) { this.stock = stock; }
    int totalDe(String client) {
        return stock.stream().filter(c -> c.client().equals(client)).mapToInt(CommandeLigne::montant).sum();
    }
}

class Demo {
    public static void main(String[] args) {
        List<CommandeLigne> stock = new ArrayList<>();
        new CommandeService(stock).passer("Ada", 42);
        System.out.println(new CommandeQuery(stock).totalDe("Ada"));
    }
}
```

## Pièges courants

- L'appliquer à une application CRUD simple : deux modèles à maintenir pour rien.
- Croire qu'il impose deux bases de données : on peut séparer les modèles sur une seule base.

## À retenir

- Écriture et lecture séparées.
- Une méthode modifie ou renvoie, pas les deux.
- Utile quand lecture et écriture ont des besoins très différents.
