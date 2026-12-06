---
mot: DELEGATION
titre: Délégation
niveau: 2
voir_aussi: [COMPOSITION, PROXY, DECORATEUR]
docs:
  - titre: Wikipedia – Delegation pattern
    url: https://en.wikipedia.org/wiki/Delegation_pattern
---

## Définition

La **délégation** consiste, pour un objet, à **confier une tâche à un autre objet** qu'il contient, plutôt que d'en hériter. C'est le mécanisme de base de la composition et de la plupart des patrons de structure (Décorateur, Proxy, Adaptateur, Pont).

## Analogie

Un chef de projet qui confie la maquette au designer et le code au développeur : il reste responsable du résultat, mais il ne fait pas tout lui-même.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

// Au lieu d'hériter d'ArrayList (et d'exposer add, remove, clear…)
class Playlist {
    private final List<String> titres = new ArrayList<>(); // l'objet délégué

    void ajouter(String titre) {
        if (titres.contains(titre)) return;   // règle métier propre à la playlist
        titres.add(titre);                    // le travail est délégué à la liste
    }

    int nombre() {
        return titres.size();                 // délégation
    }
}
```

## Pièges courants

- Hériter d'une classe juste pour réutiliser deux méthodes : on hérite aussi de toutes les autres.
- Écrire des dizaines de méthodes qui ne font que déléguer : se demander si l'interface est la bonne.
- Exposer l'objet délégué (getter sur la liste interne) : on perd le contrôle.

## À retenir

- Confier le travail à un objet contenu.
- Base de la composition.
- On n'expose que ce qui a du sens pour l'objet.
