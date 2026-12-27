---
mot: MEDIA
titre: Requête média
niveau: 1
voir_aussi: [DISPLAY, POSITION]
docs:
  - titre: MDN – Requêtes média
    url: https://developer.mozilla.org/en-US/docs/Glossary/Media_query
defis:
  - affirmation: "Une requête média n'applique un style que si une condition, comme la largeur, est remplie."
    reponse: vrai
    explication: "C'est le principe du design adaptatif : le style change selon l'écran."
    phrase: "Croire qu'une requête média s'applique toujours : elle n'agit que si la condition est vraie."
  - affirmation: "Une requête média modifie le HTML de la page selon la taille de l'écran."
    reponse: faux
    explication: "Elle agit sur le CSS uniquement ; le HTML reste identique."
    phrase: "Penser qu'une requête média change le HTML : elle ne modifie que le style appliqué."
---

## Définition

Une **requête média** applique un bloc de CSS seulement si une **condition** est vraie, par exemple une largeur d'écran maximale. Elle permet d'adapter la mise en page aux **petits écrans** sans changer le HTML.

## Analogie

Un panneau « fermé le dimanche » : la règle ne s'applique que lorsque la condition du jour est remplie.

## En pratique

```text
@media (max-width: 600px) { nav { display: none; } }
# La navigation disparaît sur un écran de moins de 600px
```

## Pièges courants

- Croire qu'une requête média s'applique toujours : elle n'agit que si la condition est vraie.
- Penser qu'une requête média change le HTML : elle ne modifie que le style appliqué.

## À retenir

- Une condition, un bloc de style.
- Idéale pour adapter la mise en page aux petits écrans.
