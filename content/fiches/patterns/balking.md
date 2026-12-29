---
mot: BALKING
titre: Balking
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Balking
  url: https://en.wikipedia.org/wiki/Balking_pattern
defis:
- affirmation: Une sauvegarde sans modification à écrire peut s'arrêter immédiatement.
  reponse: vrai
  explication: Mauvais état, on n'agit pas.
  phrase: Mauvais état, on n'agit pas.
- affirmation: Avec Balking, l'appelant attend que l'état devienne favorable.
  reponse: faux
  explication: Avec Balking, abandonner tout de suite.
  phrase: 'Attendre que l''état change : avec Balking, abandonner tout de suite.'
---

## Définition

Avec le patron Balking, **un objet ignore ou refuse un appel s'il n'est pas dans le bon état**. Contrairement à une attente gardée, l'appelant repart aussitôt.

## Analogie

Un lave-linge déjà en marche ne tient pas compte d'un second appui sur départ.

## En Java

```java
class Document {
    private boolean dirty;
    synchronized void edit() { dirty = true; }
    synchronized void save() {
        if (!dirty) return; // rien à faire, on repart
        dirty = false;
    }
}
```

## Pièges courants

- Attendre que l'état change : avec Balking, abandonner tout de suite.
- Tester l'état hors du verrou : vérifier et modifier dans le même bloc synchronisé.

## À retenir

- Mauvais état, on n'agit pas.
- Le test et l'action sont atomiques.
