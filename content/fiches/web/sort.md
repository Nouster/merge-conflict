---
mot: SORT
titre: "Sort"
niveau: 2
voir_aussi: [SORTING, FIRST]
docs:
  - titre: "MDN – Array.prototype.sort()"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
defis:
  - affirmation: "La méthode sort() renvoie une copie triée et laisse la liste d'origine intacte."
    reponse: faux
    explication: "List.sort modifie la liste en place et ne renvoie rien."
    phrase: "sort ne renvoie pas de nouvelle liste : écrire l'appel dans une variable ne donne rien."
  - affirmation: "Appeler sort() sur une liste immuable comme List.of lève une exception."
    reponse: vrai
    explication: "Une liste immuable refuse toute modification, y compris le tri en place."
    phrase: "Sur une liste immuable comme List.of, sort lève UnsupportedOperationException."
---

## Définition

**sort()** réordonne une liste en place, selon un Comparator ou l'ordre naturel des éléments.

## Analogie

Ranger ses dossiers dans l'armoire sans en photocopier un seul : la liste est triée à sa place.

## En pratique

```text
List<String> noms = new ArrayList<>(List.of("Zoé", "Ada"));
noms.sort(Comparator.naturalOrder());
```

## Pièges courants

- sort ne renvoie pas de nouvelle liste : écrire l'appel dans une variable ne donne rien.
- Sur une liste immuable comme List.of, sort lève UnsupportedOperationException.

## À retenir

- sort() = tri en place, sans copie.
- Passer un Comparator pour un ordre personnalisé.
