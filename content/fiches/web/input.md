---
mot: INPUT
titre: Champ de saisie
niveau: 1
voir_aussi: [TEXTAREA, OPTION]
docs:
  - titre: MDN – Élément input
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input
defis:
  - affirmation: "L'attribut type d'un input change son comportement, par exemple case à cocher ou curseur."
    reponse: vrai
    explication: "Par exemple checkbox crée une case, range un curseur, email contrôle le format."
    phrase: "Oublier l'attribut type d'un input : sans lui, le champ reste une saisie texte simple."
  - affirmation: "La balise input se ferme par une balise de fin, comme un paragraphe."
    reponse: faux
    explication: "input est une balise vide : elle n'a pas de balise de fin."
    phrase: "Écrire une balise de fin pour input : c'est une balise vide, sans contenu ni fermeture."
---

## Définition

L'élément **input** est un champ de **saisie** de formulaire. Son attribut **type** choisit le comportement : texte, email, case à cocher, curseur, etc. C'est une balise **vide**, sans balise de fin.

## Analogie

Une prise électrique : sa forme (le type) dit quel appareil peut s'y brancher.

## En pratique

```html
<label>Email <input type="email" name="mail"></label>
<label>Accepter <input type="checkbox" name="cgu"></label>
```

## Pièges courants

- Oublier l'attribut type d'un input : sans lui, le champ reste une saisie texte simple.
- Écrire une balise de fin pour input : c'est une balise vide, sans contenu ni fermeture.

## À retenir

- input = champ de saisie, son type change le comportement.
- Balise vide, sans fermeture.
