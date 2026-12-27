---
mot: ESCAPE
titre: ESCAPE
niveau: 1
voir_aussi: [ENCODE, DECODE]
docs:
  - titre: "MDN – Glossaire : Percent-encoding"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Percent-encoding
defis:
  - affirmation: "Insérer une saisie brute dans du HTML peut ouvrir une faille XSS."
    reponse: vrai
    explication: "Une saisie non échappée peut exécuter du code injecté dans la page."
    phrase: "Insérer une saisie utilisateur brute dans du HTML : c'est la porte ouverte aux injections (XSS)."
  - affirmation: "Échapper deux fois donne toujours le même résultat."
    reponse: faux
    explication: "Le second échappement transforme le & de l'entité : le texte affiché est faux."
    phrase: "Échapper deux fois : « &amp;lt; » s'affiche « &lt; » au lieu de « < »."
---

## Définition

**Échapper** (escape) un caractère, c'est le remplacer par une forme qui n'est pas interprétée : `<` devient `&lt;` en HTML, `%` devient `%25` dans une URL.

## Analogie

Mettre un mot entre guillemets pour le citer, sans le lire comme une consigne.

## En pratique

```html
<p>Le signe &lt; ouvre une balise.</p>
<p>Ce &amp; est un et commercial.</p>
```

## Pièges courants

- Insérer une saisie utilisateur brute dans du HTML : c'est la porte ouverte aux injections (XSS).
- Échapper deux fois : « &amp;lt; » s'affiche « &lt; » au lieu de « < ».

## À retenir

- Le HTML échappe < et & avec des entités.
- Une donnée saisie doit être échappée selon l'endroit où elle s'affiche.
