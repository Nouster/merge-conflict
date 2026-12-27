---
mot: FOOTER
titre: Footer
niveau: 1
voir_aussi: [MAIN, SECTION]
docs:
  - titre: MDN – Élément footer
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/footer
defis:
  - affirmation: "Un footer peut aussi se trouver à l'intérieur d'un article ou d'une section."
    reponse: vrai
    explication: "Il décrit le pied d'un bloc, pas seulement celui de la page entière."
    phrase: "Croire que footer est réservé au bas du site : il peut aussi fermer un article ou une section."
  - affirmation: "footer sert à définir le menu de navigation principal du site."
    reponse: faux
    explication: "Le menu de navigation relève de la balise nav ; footer sert au pied."
    phrase: "Mettre le menu principal dans footer : le menu relève de nav, le pied de footer."
---

## Définition

L'élément **footer** regroupe le **pied** d'une page ou d'un bloc : auteur, mentions légales, liens utiles. Il peut apparaître dans un article ou une section, pas seulement en bas du site.

## Analogie

La dernière page d'un livre qui donne l'éditeur et les mentions légales.

## En pratique

```html
<footer>
  <p>Mentions légales</p>
</footer>
```

## Pièges courants

- Croire que footer est réservé au bas du site : il peut aussi fermer un article ou une section.
- Mettre le menu principal dans footer : le menu relève de nav, le pied de footer.

## À retenir

- footer = pied du bloc qui le contient.
- Le menu de navigation relève de nav.
