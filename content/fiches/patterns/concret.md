---
mot: CONCRET
titre: Classe concrète
niveau: 1
voir_aussi: [FABRIQUE, CREATEUR, INSTANCIER]
docs:
  - titre: Documentation Java – Classes abstraites
    url: https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html
defis:
  - affirmation: "On peut instancier une interface avec `new`."
    reponse: faux
    explication: "Seule une classe concrète s'instancie."
    phrase: "Seule une classe concrète s'instancie avec `new`."
  - affirmation: "Le code client devrait dépendre de l'interface plutôt que de la classe concrète."
    reponse: vrai
    explication: "Il pourra changer de classe sans être modifié."
    phrase: "Le code client dépend de l'interface, pas de la classe concrète."
---

## Définition

Une classe **concrète** est une classe **complète**, que l'on peut instancier avec `new`. Une interface ou une classe abstraite, elle, décrit seulement un rôle. Les patrons de création cachent la classe concrète **derrière une interface**.

## Analogie

« Un véhicule » est une idée ; « la Clio grise garée devant chez toi » est concrète.

## En Java

```java
interface Paiement { void payer(double montant); }

// La classe concrète : elle fait vraiment le travail
class PaiementCarte implements Paiement {
    public void payer(double montant) { System.out.println("Carte : " + montant); }
}

class Caisse {
    static Paiement nouveauPaiement() { return new PaiementCarte(); }   // seul endroit qui la nomme
}
```

## Pièges courants

- Écrire `new PaiementCarte()` partout : changer de classe oblige à tout modifier.
- Croire qu'« abstrait » veut dire « compliqué » : c'est juste incomplet.

## À retenir

- Seule une classe concrète s'instancie avec `new`.
- Le code client dépend de l'interface, pas de la classe concrète.
