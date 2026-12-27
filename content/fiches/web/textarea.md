---
mot: TEXTAREA
titre: Zone de texte
niveau: 1
voir_aussi: [INPUT, SELECT]
docs:
  - titre: MDN – Élément textarea
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea
defis:
  - affirmation: "Le textarea permet de saisir un texte sur plusieurs lignes."
    reponse: vrai
    explication: "C'est sa fonction : un champ multi-lignes, à l'inverse d'un input simple."
    phrase: "Utiliser input pour un long message : input n'accepte qu'une ligne, textarea en accepte plusieurs."
  - affirmation: "Le texte par défaut d'un textarea s'écrit dans un attribut value."
    reponse: faux
    explication: "Il se place entre la balise ouvrante et la balise fermante."
    phrase: "Croire que le texte par défaut va dans un attribut value : il se place entre les balises."
---

## Définition

L'élément **textarea** est un champ de saisie pour un **texte sur plusieurs lignes**. Son contenu par défaut se place **entre** ses balises ouvrante et fermante.

## Analogie

Une feuille libre à remplir au stylo, par opposition à une case de formulaire pour un seul mot.

## En pratique

```html
<label for="message">Message</label>
<textarea id="message" name="message" rows="4">Écrivez ici…</textarea>
```

## Pièges courants

- Utiliser input pour un long message : input n'accepte qu'une ligne, textarea en accepte plusieurs.
- Croire que le texte par défaut va dans un attribut value : il se place entre les balises.

## À retenir

- textarea = saisie multi-lignes.
- Le texte initial se met entre les balises.
