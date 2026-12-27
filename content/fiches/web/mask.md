---
mot: "MASK"
titre: "Masque CSS"
niveau: 3
voir_aussi: [SPRITE]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask
defis:
  - reponse: vrai
    affirmation: "`mask-image` utilise la transparence de l'image pour décider ce qui s'affiche."
    explication: "Les zones transparentes de l'image disparaissent de l'élément."
    phrase: "`mask-image` utilise la transparence de l'image pour décider ce qui s'affiche."
  - reponse: faux
    affirmation: "Une image entièrement opaque découpe fortement l'élément."
    explication: "Une image opaque partout ne découpe presque rien."
    phrase: "Un dégradé peut servir de masque et rendre l'élément progressivement transparent."
---

## Définition

Un **masque CSS** (`mask-image`) rend certaines zones d'un élément transparentes selon une image : les zones opaques restent visibles, les autres disparaissent.

## Analogie

Comme un pochoir : seul ce qui passe par les trous est peint.

## En pratique

```text
.icone {
  -webkit-mask-image: url(logo.svg);
  mask-image: url(logo.svg);
}
```

## Pièges courants

- Les navigateurs anciens exigent encore le préfixe `-webkit-`.
- Une image entièrement opaque ne découpe presque rien.

## À retenir

- `mask-image` utilise la transparence de l'image pour décider ce qui s'affiche.
- Un dégradé peut servir de masque et rendre l'élément progressivement transparent.
