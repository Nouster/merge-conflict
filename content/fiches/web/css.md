---
mot: CSS
titre: CSS
niveau: 1
voir_aussi: [HTML, RENDU, DOM]
docs:
  - titre: MDN – CSS
    url: https://developer.mozilla.org/fr/docs/Web/CSS
defis:
  - affirmation: "Quand deux règles CSS se contredisent, la première écrite gagne."
    reponse: faux
    explication: "À force égale, c'est la dernière."
    phrase: "À précision égale, la dernière règle écrite gagne."
  - affirmation: "Un même fichier CSS peut habiller toutes les pages d'un site."
    reponse: vrai
    explication: "Il suffit de le lier dans chacune."
    phrase: "Un même fichier CSS peut habiller toutes les pages d'un site."
---

## Définition

**CSS** décrit **l'apparence** d'une page : couleurs, tailles, marges, mise en page. Une règle vise des éléments avec un sélecteur, puis leur donne des propriétés. Quand plusieurs règles visent le même élément, la plus précise l'emporte ; à précision égale, la dernière écrite.

## Analogie

La décoration d'une maison : peinture, meubles, rideaux, sur un plan qui ne change pas.

## En pratique

```html
<style>
  h1 { color: navy; }
  h1 { color: crimson; }  /* écrite après : c'est elle qui gagne */
</style>
<h1>Titre</h1>
```

## Pièges courants

- Mettre des styles directement dans chaque balise au lieu d'une feuille partagée.
- S'étonner qu'une règle soit ignorée sans vérifier qu'une autre, plus précise, la remplace.

## À retenir

- Un même fichier CSS peut habiller toutes les pages d'un site.
- À précision égale, la dernière règle écrite gagne.
