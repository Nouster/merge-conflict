---
mot: FLUX
titre: Flux d'événements
niveau: 3
voir_aussi: [SOURCE, REJOUER, EVENEMENT]
docs:
  - titre: Microsoft – Event Sourcing
    url: https://learn.microsoft.com/fr-fr/azure/architecture/patterns/event-sourcing
defis:
  - affirmation: "L'ordre des événements d'un flux n'a pas d'importance."
    reponse: faux
    explication: "Rejouer dans le désordre donne un autre état."
    phrase: "L'ordre des événements d'un flux compte."
  - affirmation: "En Event Sourcing, chaque objet a son propre flux."
    reponse: vrai
    explication: "Toutes les étapes d'une commande, par exemple."
    phrase: "Chaque objet a son propre flux."
---

## Définition

Un **flux** (*stream*) est la **suite ordonnée** des événements d'un même objet : créée, payée, expédiée, livrée. L'**ordre compte** : on ajoute à la fin et on relit du début. Chaque nouvel événement porte souvent un numéro de version.

## Analogie

Le carnet de bord d'un bateau : une ligne par événement, dans l'ordre, sans jamais arracher de page.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

record EvtCommande(int version, String quoi) {}

class FluxCommande {
    private final List<EvtCommande> evts = new ArrayList<>();
    void ajouter(int versionAttendue, String quoi) {
        if (versionAttendue != evts.size()) throw new IllegalStateException("conflit : flux modifié entre-temps");
        evts.add(new EvtCommande(evts.size() + 1, quoi));   // toujours à la fin, dans l'ordre
    }
}
```

## Pièges courants

- Croire que l'ordre des événements n'a pas d'importance.
- Mélanger les événements de plusieurs objets dans un même flux sans les distinguer.

## À retenir

- L'ordre des événements d'un flux compte.
- Chaque objet a son propre flux.
