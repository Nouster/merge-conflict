---
mot: SOURCE
titre: Event Sourcing
niveau: 3
voir_aussi: [REJOUER, FLUX, CQRS, HISTORIQUE]
docs:
  - titre: Martin Fowler – Event Sourcing
    url: https://martinfowler.com/eaaDev/EventSourcing.html
defis:
  - affirmation: "En Event Sourcing, on corrige une erreur en modifiant l'événement fautif."
    reponse: faux
    explication: "On ajoute un événement de correction."
    phrase: "On corrige par un nouvel événement, jamais en modifiant l'ancien."
  - affirmation: "En Event Sourcing, l'état se déduit des événements stockés."
    reponse: vrai
    explication: "On ne stocke pas l'état lui-même."
    phrase: "En Event Sourcing, l'état se déduit des événements stockés."
---

## Définition

Avec l'**Event Sourcing**, on ne stocke pas l'état d'un objet mais **la suite de ses événements** (déposé 50 €, retiré 20 €). L'état se **déduit** en les rejouant. On garde tout l'historique : on peut l'auditer ou bâtir de nouvelles vues.

## Analogie

Un relevé bancaire : le solde n'est que la somme de toutes les opérations listées.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

record Operation(String type, long montant) {}

class JournalCompte {
    private final List<Operation> evenements = new ArrayList<>();   // seule chose stockée
    void ajouter(Operation o) { evenements.add(o); }                 // on n'efface jamais

    long solde() {   // l'état se déduit
        return evenements.stream().mapToLong(o -> o.type().equals("depot") ? o.montant() : -o.montant()).sum();
    }
}
```

## Pièges courants

- Modifier ou supprimer un événement stocké : on ajoute plutôt une correction.
- Utiliser l'Event Sourcing pour une simple liste de contacts : le coût dépasse le gain.

## À retenir

- En Event Sourcing, l'état se déduit des événements stockés.
- On corrige par un nouvel événement, jamais en modifiant l'ancien.
