---
mot: DEMETER
titre: Loi de Déméter
niveau: 3
voir_aussi: [COUPLAGE, ENCAPSULATION, DELEGATION]
docs:
  - titre: Wikipédia – Loi de Déméter
    url: https://fr.wikipedia.org/wiki/Loi_de_D%C3%A9m%C3%A9ter
defis:
  - affirmation: "`stream().filter().map()` viole la loi de Déméter."
    reponse: faux
    explication: "Ces chaînes ne traversent pas l'intérieur d'objets métier."
    phrase: "L'appliquer à l'aveugle aux flux et aux objets de données (`stream().filter().map()`, `record`) : ce n'est pas une violation, ces chaînes ne traversent pas l'intérieur d'objets métier."
  - affirmation: "`a.getB().getC().faire()` expose des détails internes."
    reponse: vrai
    explication: "Chaque `get` révèle la structure d'un autre objet."
    phrase: "Les « trains d'appels » `a.getB().getC().faire()` : chaque `get` expose un détail interne."
---

## Définition

La loi de Déméter (« **ne parle qu'à tes amis immédiats** ») dit qu'une méthode ne devrait appeler que des méthodes de : l'objet courant, ses paramètres, les objets qu'elle crée, et ses attributs. Pas des objets obtenus **à travers** eux. Elle limite le couplage : on ne dépend pas de la structure interne des autres.

## Analogie

Pour payer, on demande au client de régler ; on ne fouille pas dans sa poche pour prendre son portefeuille et en sortir la carte.

## En Java

```java
class Portefeuille {
    private double argent = 50;
    boolean debiter(double montant) {
        if (montant > argent) return false;
        argent -= montant;
        return true;
    }
}

class Client {
    private final Portefeuille portefeuille = new Portefeuille();

    // Le client sait payer : on lui demande, sans voir son portefeuille
    boolean payer(double montant) {
        return portefeuille.debiter(montant);
    }
}

class Caisse {
    boolean encaisser(Client client, double montant) {
        // ✗ client.getPortefeuille().debiter(montant);  → connaît trop de choses
        return client.payer(montant);                    // ✓ parle à son ami direct
    }
}
```

## Pièges courants

- Les « trains d'appels » `a.getB().getC().faire()` : chaque `get` expose un détail interne.
- L'appliquer à l'aveugle aux flux et aux objets de données (`stream().filter().map()`, `record`) : ce n'est pas une violation, ces chaînes ne traversent pas l'intérieur d'objets métier.

## À retenir

- Un seul point par ligne, en première approximation.
- « Tell, don't ask » : demander à l'objet de faire.
- Moins de couplage, des classes plus faciles à modifier.
