---
mot: BLOAT
titre: Bloat
niveau: 3
voir_aussi: []
docs:
- titre: refactoring.guru
  url: https://refactoring.guru/refactoring/smells/bloaters
defis:
- affirmation: Odeur de taille.
  reponse: vrai
  explication: 'Les bloaters sont du code devenu trop gros pour être manipulé : méthodes, classes, listes de paramètres..'
  phrase: Odeur de taille.
- affirmation: 'Bonne idée : attendre la grande réécriture.'
  reponse: faux
  explication: Découper au fil des changements.
  phrase: 'Attendre la grande réécriture : découper au fil des changements.'
---

## Définition

Les **bloaters** sont du code devenu trop gros pour être manipulé : méthodes, classes, listes de paramètres.

## Analogie

Une valise qu'on remplit sans jamais rien retirer.

## En Java

```java
class Commande {
    void traiter(String a, String b, int c, boolean d, boolean e) {} // trop de paramètres
}
```

## Pièges courants

- Attendre la grande réécriture : découper au fil des changements.
- Juger au seul nombre de lignes : c'est le mélange des rôles qui gêne.

## À retenir

- Odeur de taille.
- On découpe par petites étapes.
