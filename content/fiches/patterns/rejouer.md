---
mot: REJOUER
titre: Rejouer les événements
niveau: 3
voir_aussi: [SOURCE, FLUX, PROJECTION, EVENEMENT]
docs:
  - titre: Microsoft – Event Sourcing
    url: https://learn.microsoft.com/fr-fr/azure/architecture/patterns/event-sourcing
defis:
  - affirmation: "Rejouer les événements renvoie des e-mails aux clients."
    reponse: faux
    explication: "On ne rejoue que le calcul de l'état ; les effets extérieurs ne doivent pas repartir."
    phrase: "Relancer des effets extérieurs (e-mails, paiements) en rejouant."
  - affirmation: "Un instantané évite de tout rejouer depuis le début."
    reponse: vrai
    explication: "On repart de l'instantané."
    phrase: "Un instantané évite de tout rejouer."
---

## Définition

**Rejouer**, c'est **relire dans l'ordre** tous les événements d'un objet pour **reconstruire son état**. C'est ainsi qu'on charge un objet en Event Sourcing, ou qu'on remplit une nouvelle projection. Un **instantané** évite de tout relire.

## Analogie

Retrouver le score d'une partie d'échecs en rejouant tous les coups notés.

## En Java

```java
import java.util.List;

sealed interface Evt permits Depot, Retrait {}
record Depot(long montant) implements Evt {}
record Retrait(long montant) implements Evt {}

class Compte {
    long solde;
    static Compte rejouer(List<Evt> flux) {
        Compte c = new Compte();
        for (Evt e : flux) {
            if (e instanceof Depot d) c.solde += d.montant();
            else if (e instanceof Retrait r) c.solde -= r.montant();
        }
        return c;   // l'état est reconstruit à partir des événements
    }
}
```

## Pièges courants

- Relancer des effets extérieurs (e-mails, paiements) en rejouant.
- Rejouer des milliers d'événements à chaque chargement, sans instantané.

## À retenir

- Rejouer, c'est relire les événements pour reconstruire l'état.
- Un instantané évite de tout rejouer.
