---
mot: EVENEMENT
titre: Événement
niveau: 1
voir_aussi: [NOTIFIER, PUBLIER, ECOUTEUR]
docs:
  - titre: Refactoring.Guru – Observateur
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "Un événement se nomme à l'impératif, comme `PayerCommande`."
    reponse: faux
    explication: "Un événement est un fait passé : `CommandePayee`."
    phrase: "Un événement se nomme au passé."
  - affirmation: "Un événement transporte les informations utiles sur ce qui s'est passé."
    reponse: vrai
    explication: "Quoi, quand, sur quel objet."
    phrase: "Un événement transporte ce qu'il faut savoir sur ce qui s'est passé."
---

## Définition

Un **événement** est un **fait qui vient de se produire** : un clic, une commande payée, un stock épuisé. On le **nomme au passé** et on l'envoie aux objets intéressés, avec les informations utiles.

## Analogie

Une notification de colis : « votre colis a été livré », avec l'heure et l'adresse.

## En Java

```java
import java.time.Instant;

// Un événement : un fait passé, immuable, avec ce qu'il faut savoir
record CommandePayee(long commandeId, double montant, Instant quand) {}

interface Ecouteur { void recevoir(CommandePayee e); }

class Facturation implements Ecouteur {
    public void recevoir(CommandePayee e) {
        System.out.println("Facture pour la commande " + e.commandeId());
    }
}
```

## Pièges courants

- Le nommer comme un ordre : un ordre peut être refusé, un événement est déjà arrivé.
- Le rendre modifiable : un fait passé ne change plus.

## À retenir

- Un événement se nomme au passé.
- Un événement transporte ce qu'il faut savoir sur ce qui s'est passé.
