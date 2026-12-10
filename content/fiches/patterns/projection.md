---
mot: PROJECTION
titre: Projection (vue de lecture)
niveau: 3
voir_aussi: [CQRS, LECTURE, EVENEMENT, REJOUER]
docs:
  - titre: Microsoft – Event Sourcing
    url: https://learn.microsoft.com/fr-fr/azure/architecture/patterns/event-sourcing
defis:
  - affirmation: "Une projection perdue fait perdre les données."
    reponse: faux
    explication: "On la reconstruit en rejouant les événements."
    phrase: "Une projection perdue se reconstruit en rejouant les événements."
  - affirmation: "Une même suite d'événements peut alimenter plusieurs projections."
    reponse: vrai
    explication: "Une par écran ou par besoin."
    phrase: "Une même suite d'événements peut alimenter plusieurs projections."
---

## Définition

Une **projection** est une **vue de lecture** calculée à partir des événements, **rangée exprès** pour un écran ou une requête : le nombre de commandes par client, le tableau de bord du jour. On peut en avoir plusieurs, et en ajouter une plus tard en rejouant l'historique.

## Analogie

Les statistiques d'un match calculées à partir du film de la rencontre : on peut en tirer d'autres en le revoyant.

## En Java

```java
import java.util.HashMap;
import java.util.List;
import java.util.Map;

record CommandePassee(String client, double montant) {}

class TotalParClient {   // une projection
    final Map<String, Double> totaux = new HashMap<>();
    void appliquer(CommandePassee e) { totaux.merge(e.client(), e.montant(), Double::sum); }

    static TotalParClient construire(List<CommandePassee> historique) {
        TotalParClient p = new TotalParClient();
        historique.forEach(p::appliquer);   // reconstruite à partir des événements
        return p;
    }
}
```

## Pièges courants

- Modifier une projection à la main : elle doit seulement refléter les événements.
- Mettre des règles métier dans une projection.

## À retenir

- Une même suite d'événements peut alimenter plusieurs projections.
- Une projection perdue se reconstruit en rejouant les événements.
