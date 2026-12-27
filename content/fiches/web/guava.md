---
mot: GUAVA
titre: "Guava"
niveau: 2
voir_aussi: [SORT, STREAM]
docs:
  - titre: "Guava (dépôt officiel Google)"
    url: https://github.com/google/guava
defis:
  - affirmation: "Guava ajoute un serveur HTTP intégré à une application Java."
    reponse: faux
    explication: "Guava est une bibliothèque d'outils : collections, caches, texte. Elle ne fournit ni routes ni serveur."
    phrase: "Guava n'est pas un framework web : il ne fournit ni routes ni serveur."
  - affirmation: "Une ImmutableList refuse toute modification, add compris."
    reponse: vrai
    explication: "Une liste immuable ne peut pas être modifiée après sa création."
    phrase: "Une ImmutableList refuse toute modification : add lève une exception."
---

## Définition

**Guava** est une bibliothèque de Google qui ajoute aux collections Java des types immuables, des caches et des outils pour le texte.

## Analogie

Une trousse d'outils complémentaire à la boîte de base de la maison : elle sert à ce que la boîte de base ne fait pas.

## En pratique

```text
ImmutableList<String> roles = ImmutableList.of("admin", "user");
List<String> morceaux = Splitter.on(',').trimResults().splitToList("a, b");
```

## Pièges courants

- Une ImmutableList refuse toute modification : add lève une exception.
- Guava n'est pas un framework web : il ne fournit ni routes ni serveur.

## À retenir

- Guava = collections immuables, caches, utilitaires.
- Les types immuables protègent des modifications accidentelles.
