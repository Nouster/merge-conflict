---
mot: READMODEL
titre: Read model (modèle de lecture)
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Read model (modèle de lecture)
  url: https://martinfowler.com/bliki/CQRS.html
defis:
- affirmation: Le read model est mis à jour à partir de ce que le modèle d'écriture a enregistré.
  reponse: vrai
  explication: Il est optimisé pour la lecture.
  phrase: Il est optimisé pour la lecture.
- affirmation: Les commandes métier s'écrivent directement dans le read model.
  reponse: faux
  explication: Écrire via le modèle d'écriture et projeter ensuite.
  phrase: 'Écrire les commandes métier dans le read model : écrire via le modèle d''écriture et projeter ensuite.'
---

## Définition

Un read model est **une représentation des données préparée pour les requêtes**, séparée du modèle qui écrit. Il rend les lectures simples et rapides, au prix d'une mise à jour parfois différée.

## Analogie

Le panneau des départs d'une gare, recopié depuis la régulation pour être lu d'un coup d'œil.

## En Java

```java
import java.util.*;

class OrderView {
    private final Map<String, Integer> totals = new HashMap<>(); // vue prête à lire
    void on(String client, int amount) { totals.merge(client, amount, Integer::sum); }
    int totalFor(String client) { return totals.getOrDefault(client, 0); }
}
```

## Pièges courants

- Écrire les commandes métier dans le read model : écrire via le modèle d'écriture et projeter ensuite.
- Croire la vue toujours à jour : prévoir un décalage entre écriture et lecture.

## À retenir

- Il est optimisé pour la lecture.
- Il peut être reconstruit depuis la source.
