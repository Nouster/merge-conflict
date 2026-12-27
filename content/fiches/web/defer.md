---
mot: "DEFER"
titre: "Attribut defer"
niveau: 3
voir_aussi: [HINT, SPLITTING]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script
defis:
  - reponse: vrai
    affirmation: "Un script `defer` s'exécute avant l'événement `DOMContentLoaded`."
    explication: "Il attend la fin de l'analyse du HTML."
    phrase: "Un script `defer` s'exécute avant l'événement `DOMContentLoaded`."
  - reponse: faux
    affirmation: "Un script `defer` bloque l'analyse du HTML pendant son téléchargement."
    explication: "Il se télécharge en parallèle et ne bloque pas l'analyse du HTML."
    phrase: "Les scripts `defer` gardent leur ordre d'apparition dans le HTML."
---

## Définition

L'attribut **defer** demande au navigateur de télécharger le script en parallèle, puis de l'exécuter après l'analyse du HTML, dans l'ordre des balises. Il ne bloque pas le rendu.

## Analogie

Comme un pied de page : il arrive tard, mais dans l'ordre prévu, quand la page est prête.

## En pratique

```html
<script src="app.js" defer></script>
<script src="analytics.js" async></script>
```

## Pièges courants

- `async` ne garantit pas l'ordre d'exécution, contrairement à `defer`.
- L'attribut `defer` est ignoré sur un script inline : il ne concerne que les scripts externes.

## À retenir

- Un script `defer` s'exécute avant l'événement `DOMContentLoaded`.
- Les scripts `defer` gardent leur ordre d'apparition dans le HTML.
