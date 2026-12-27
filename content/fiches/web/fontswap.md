---
mot: "FONTSWAP"
titre: "Swap de police"
niveau: 3
voir_aussi: [CLS]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face
defis:
  - reponse: vrai
    affirmation: "Avec `swap`, le texte reste visible pendant le chargement de la police web."
    explication: "Le navigateur n'attend pas la police pour afficher le texte."
    phrase: "Avec `swap`, le texte reste visible pendant le chargement de la police web."
  - reponse: faux
    affirmation: "Avec `swap`, le texte disparaît tant que la police web n'est pas chargée."
    explication: "Le texte reste visible grâce à la police de secours."
    phrase: "Une police de secours proche de la police web réduit le saut de mise en page."
---

## Définition

La valeur **swap** de `font-display` affiche le texte tout de suite avec une police de secours, puis remplace le rendu dès que la police web est prête. Le texte reste lisible pendant le téléchargement.

## Analogie

Comme un remplaçant qui joue en attendant le titulaire, puis cède sa place.

## En pratique

```text
@font-face {
  font-family: "Inter";
  src: url("inter.woff2") format("woff2");
  font-display: swap;
}
```

## Pièges courants

- Le remplacement peut provoquer un léger saut de mise en page, donc un score CLS.
- Une police de secours très différente rend le saut plus visible.

## À retenir

- Avec `swap`, le texte reste visible pendant le chargement de la police web.
- Une police de secours proche de la police web réduit le saut de mise en page.
