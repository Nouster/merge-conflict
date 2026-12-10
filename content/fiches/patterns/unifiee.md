---
mot: UNIFIEE
titre: Interface unifiée
niveau: 2
voir_aussi: [FACADE, SOUSSYSTEME, ADAPTATEUR]
docs:
  - titre: Refactoring.Guru – Façade
    url: https://refactoring.guru/fr/design-patterns/facade
defis:
  - affirmation: "Une interface unifiée regroupe toutes les méthodes de toutes les classes."
    reponse: faux
    explication: "Elle offre seulement les quelques opérations utiles."
    phrase: "Une interface unifiée offre seulement les opérations utiles."
  - affirmation: "Une façade offre une interface unifiée à un sous-système."
    reponse: vrai
    explication: "Une seule entrée au lieu de dix classes."
    phrase: "Une façade offre une interface unifiée à un sous-système."
---

## Définition

Une interface **unifiée** est **une seule entrée** pour tout un ensemble de classes. La façade en offre une à son sous-système, avec **quelques méthodes** de haut niveau, au lieu de laisser le client manipuler dix classes.

## Analogie

Le guichet unique d'une mairie : un seul comptoir pour l'état civil, les cartes d'identité et les inscriptions.

## En Java

```java
class Compte { void ouvrir(String nom) {} }
class Carte { void commander(String nom) {} }
class Courrier { void bienvenue(String nom) {} }

class Banque {   // interface unifiée : une méthode au lieu de trois classes
    void nouveauClient(String nom) {
        new Compte().ouvrir(nom);
        new Carte().commander(nom);
        new Courrier().bienvenue(nom);
    }
}
```

## Pièges courants

- Recopier dans la façade toutes les méthodes du sous-système.
- Faire une façade unique pour tout le programme : elle devient un objet qui fait tout.

## À retenir

- Une interface unifiée offre seulement les opérations utiles.
- Une façade offre une interface unifiée à un sous-système.
