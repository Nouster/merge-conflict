---
mot: INLINE
titre: En ligne
niveau: 1
voir_aussi: [DISPLAY, HEIGHT]
docs:
  - titre: MDN – Contenu de niveau inline
    url: https://developer.mozilla.org/en-US/docs/Glossary/Inline-level_content
defis:
  - affirmation: "Un élément en ligne reste sur la même ligne que le texte qui l'entoure."
    reponse: vrai
    explication: "Il ne provoque pas de saut de ligne, comme un span au milieu d'une phrase."
    phrase: "Croire qu'un élément en ligne prend une ligne entière : il reste dans le texte qui l'entoure."
  - affirmation: "Un élément en ligne accepte toujours une largeur et une hauteur explicites."
    reponse: faux
    explication: "width et height sont ignorés pour un span ; les images restent une exception."
    phrase: "Penser que width s'applique à un span : un élément en ligne ignore width et height."
---

## Définition

Un élément **en ligne** (inline) reste dans le **flux du texte** : il ne provoque pas de saut de ligne. Un span en est un exemple. Il ignore en général **width** et **height**, sauf pour les éléments remplacés comme les images.

## Analogie

Un mot dans une phrase : il occupe sa place sur la ligne, sans en prendre une entière.

## En pratique

```html
<p><span>Le texte</span> continue sur la même ligne.</p>
<p>Un <span>autre</span> exemple, dans le même paragraphe.</p>
```

## Pièges courants

- Croire qu'un élément en ligne prend une ligne entière : il reste dans le texte qui l'entoure.
- Penser que width s'applique à un span : un élément en ligne ignore width et height.

## À retenir

- Inline = dans le texte, sans saut de ligne.
- Pour fixer une taille, passer en block ou inline-block.
