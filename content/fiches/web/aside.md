---
mot: ASIDE
titre: Aside
niveau: 1
voir_aussi: [SECTION, FOOTER]
docs:
  - titre: MDN – Élément aside
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/aside
defis:
  - affirmation: "Un aside contient un contenu annexe, lié de loin au reste de la page."
    reponse: vrai
    explication: "C'est le sens de la balise : un contenu à côté, pas le cœur de la page."
    phrase: "Utiliser aside pour un simple bloc de style : la balise porte un sens de contenu annexe, pas de présentation."
  - affirmation: "L'élément aside sert surtout à mettre un texte en gras."
    reponse: faux
    explication: "La mise en forme se fait en CSS ; aside décrit le sens du contenu."
    phrase: "Confondre aside avec div : aside signifie un contenu annexe, div n'a aucun sens."
---

## Définition

L'élément **aside** regroupe un contenu **annexe**, lié de façon indirecte au reste de la page, comme un encadré ou une barre latérale. Il porte un **sens** pour le lecteur et les technologies d'assistance.

## Analogie

Une note en marge d'un livre : elle complète le texte sans faire partie du récit principal.

## En pratique

```html
<article>
  <p>Le DNS traduit les noms en adresses.</p>
  <aside>Définition : un nom de domaine est une étiquette lisible.</aside>
</article>
```

## Pièges courants

- Utiliser aside pour un simple bloc de style : la balise porte un sens de contenu annexe, pas de présentation.
- Confondre aside avec div : aside signifie un contenu annexe, div n'a aucun sens.

## À retenir

- aside = contenu annexe, lié de loin au reste.
- Le style se règle en CSS, pas avec la balise.
