---
mot: "SPRITE"
titre: "Sprite"
niveau: 3
voir_aussi: [SRCSET]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/use
defis:
  - reponse: vrai
    affirmation: "`<use href=\"#id\">` affiche un symbole SVG référencé par son identifiant."
    explication: "Le symbole est défini une fois et réutilisé partout."
    phrase: "`<use href=\"#id\">` affiche un symbole SVG référencé par son identifiant."
  - reponse: faux
    affirmation: "Un `<symbol>` est toujours visible sans être référencé."
    explication: "Un sprite réduit le nombre de requêtes pour les petites icônes."
    phrase: "Un sprite réduit le nombre de requêtes pour les petites icônes."
---

## Définition

Un **sprite** regroupe plusieurs icônes dans un seul fichier, chacune étant affichée par sa position ou son identifiant. En SVG, un `<symbol>` est réutilisé avec `<use>`.

## Analogie

Une planche de timbres : on découpe celui qu'on veut.

## En pratique

```html
<svg hidden>
  <symbol id="home" viewBox="0 0 24 24"><path d="M3 12L12 3l9 9"/></symbol>
</svg>
<svg width="24" height="24"><use href="#home"/></svg>
```

## Pièges courants

- Un symbole SVG caché n'est pas visible tant qu'un `<use>` ne le référence pas.
- Un sprite PNG doit être découpé avec `background-position`, sinon toute la planche s'affiche.

## À retenir

- `<use href="#id">` affiche un symbole SVG référencé par son identifiant.
- Un sprite réduit le nombre de requêtes pour les petites icônes.
