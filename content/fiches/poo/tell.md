---
mot: TELL
titre: Tell, don't ask
niveau: 3
voir_aussi: [ENCAPSULATION, DEMETER, ANEMIQUE, COHESION]
docs:
  - titre: Martin Fowler – Tell Don't Ask
    url: https://martinfowler.com/bliki/TellDontAsk.html
defis:
  - affirmation: "« Tell, don't ask » veut dire qu'on demande son état à l'objet pour décider à sa place."
    reponse: faux
    explication: "C'est l'inverse : on lui dit quoi faire, il décide."
    phrase: "Multiplier les getters pour prendre la décision à l'extérieur."
  - affirmation: "Elle réduit le besoin d'accesseurs."
    reponse: vrai
    explication: "On n'a plus à lire l'état pour agir dessus."
    phrase: "La logique près des données."
---

## Définition

**Tell, don't ask** : **dis à l'objet quoi faire** plutôt que de lui demander son état pour décider à sa place. La logique reste **près des données**, et l'objet protège ses règles.

## Analogie

Dire au serveur « apportez-moi l'addition » au lieu d'aller lire son carnet pour la calculer.

## En Java

```java
class Compte {
    private int solde;

    // On dit à l'objet quoi faire
    void debiter(int montant) {
        if (montant > solde) throw new IllegalStateException("Solde insuffisant");
        solde -= montant;
    }
}

// À éviter : l'appelant décide à la place du compte
// if (compte.getSolde() >= 10) compte.setSolde(compte.getSolde() - 10);
```

## Pièges courants

- Multiplier les getters pour prendre la décision à l'extérieur.
- L'appliquer à l'excès : un objet qui ne rend aucune information devient inutilisable.

## À retenir

- La logique près des données.
- Moins d'accesseurs.
