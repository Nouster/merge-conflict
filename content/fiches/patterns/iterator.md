---
mot: "ITERATOR"
titre: "Iterator"
niveau: 1
voir_aussi: ["OBSERVER", "HANDLER", "STEP"]
docs:
  - titre: "Refactoring.Guru – Iterator"
    url: https://refactoring.guru/fr/design-patterns/iterator
defis:
  - affirmation: "Le for-each de Java s'appuie sur un itérateur."
    reponse: vrai
    explication: "Toute `Iterable` peut y passer."
    phrase: "`hasNext` puis `next` suffisent à tout parcourir."
  - affirmation: "On peut modifier librement la liste pendant le parcours."
    reponse: faux
    explication: "L'itérateur lève souvent une exception."
    phrase: "Modifier la collection pendant le parcours et recevoir une `ConcurrentModificationException`."
---

## Définition

L'**Iterator** parcourt une collection **sans révéler sa structure**. Liste, ensemble ou arbre se lisent avec les mêmes méthodes.

## Analogie

La télécommande qui passe à la chaîne suivante sans savoir comment elles sont rangées.

## En Java

```java
class Count {
    void print(java.util.List<String> names) {
        java.util.Iterator<String> it = names.iterator();   // le parcours est un objet
        while (it.hasNext()) System.out.println(it.next());
    }
}
```

## Pièges courants

- Modifier la collection pendant le parcours et recevoir une `ConcurrentModificationException`.
- Réutiliser un itérateur déjà épuisé.

## À retenir

- `hasNext` puis `next` suffisent à tout parcourir.
- Le for-each utilise un itérateur.
