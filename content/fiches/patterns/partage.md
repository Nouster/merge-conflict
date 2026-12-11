---
mot: PARTAGE
titre: Partage d'objets
niveau: 2
voir_aussi: [POIDSMOUCHE, MEMOIRE, POOL]
docs:
  - titre: Refactoring.Guru – Poids-mouche
    url: https://refactoring.guru/fr/design-patterns/flyweight
defis:
  - affirmation: "On peut partager un objet modifiable sans risque."
    reponse: faux
    explication: "Une modification se verrait partout où il est partagé."
    phrase: "Un objet partagé doit être immuable."
  - affirmation: "Le Poids-mouche partage un même objet entre des milliers d'usages."
    reponse: vrai
    explication: "Au lieu d'en créer des milliers."
    phrase: "Le Poids-mouche partage un même objet entre de nombreux usages."
---

## Définition

Le **partage** consiste à utiliser **un seul objet** à plusieurs endroits au lieu d'en créer un par usage. Le Poids-mouche partage la partie commune (une police, une texture) ; elle doit être **immuable**, sinon une modification se verrait partout.

## Analogie

Une seule photocopie affichée au tableau au lieu de trente copies : tant que personne n'écrit dessus.

## En Java

```java
import java.util.HashMap;
import java.util.Map;

record Police(String nom, int taille) {}   // immuable : sûre à partager

class Polices {
    private static final Map<String, Police> cache = new HashMap<>();
    static Police obtenir(String nom, int taille) {
        // la même Police est partagée par toutes les lettres qui l'utilisent
        return cache.computeIfAbsent(nom + taille, k -> new Police(nom, taille));
    }
}
```

## Pièges courants

- Oublier que `Integer.valueOf` partage les petits nombres : comparer deux `Integer` avec `==` donne des surprises.
- Partager un objet modifiable : une modification se voit partout.

## À retenir

- Le Poids-mouche partage un même objet entre de nombreux usages.
- Un objet partagé doit être immuable.
