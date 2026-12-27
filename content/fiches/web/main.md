---
mot: MAIN
titre: Main
niveau: 1
voir_aussi: [SECTION, FOOTER]
docs:
  - titre: MDN – Élément main
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/main
defis:
  - affirmation: "Une page doit contenir un seul élément main visible."
    reponse: vrai
    explication: "Il marque le contenu principal ; les lecteurs d'écran s'en servent pour y aller directement."
    phrase: "Mettre plusieurs main visibles dans une page : un seul contenu principal est attendu."
  - affirmation: "L'élément main sert à regrouper le menu et le pied de page."
    reponse: faux
    explication: "Le menu relève de nav et le pied de footer ; main regroupe le contenu principal."
    phrase: "Penser que main contient le menu et le pied : ceux-ci relèvent de nav et de footer."
---

## Définition

L'élément **main** englobe le **contenu principal** de la page, celui qui est propre à cette page et non répété ailleurs. Une page n'en contient qu'**un seul** visible.

## Analogie

Le corps d'une lettre, par opposition à l'en-tête et à la signature qui l'entourent.

## En pratique

```html
<main>
  <h1>Mon blog</h1>
  <p>Le contenu principal.</p>
</main>
```

## Pièges courants

- Mettre plusieurs main visibles dans une page : un seul contenu principal est attendu.
- Penser que main contient le menu et le pied : ceux-ci relèvent de nav et de footer.

## À retenir

- main = contenu principal, unique et visible.
- Les lecteurs d'écran peuvent y aller directement.
