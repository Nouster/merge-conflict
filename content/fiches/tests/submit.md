---
mot: SUBMIT
titre: "Envoi d'un formulaire"
niveau: 1
voir_aussi: [FORM, BUTTON, PRESS, INPUT]
docs:
  - titre: "MDN – Élément form"
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form
defis:
  - affirmation: "La touche Entrée peut envoyer un formulaire."
    reponse: vrai
    explication: "C'est le cas dans un champ de texte d'un formulaire doté d'un bouton d'envoi."
    phrase: "Oublier que la touche Entrée peut aussi envoyer le formulaire."
  - affirmation: "On peut vérifier le résultat sans attendre la réponse de la page."
    reponse: faux
    explication: "La page n'a pas forcément fini : il faut attendre."
    phrase: "Vérifier le résultat sans attendre la réponse de la page."
---

## Définition

Soumettre (submit) un formulaire, c'est **envoyer les valeurs saisies** au serveur ou au code de la page. Un test remplit les champs, déclenche l'envoi puis vérifie l'effet.

## Analogie

Glisser le courrier dans la boîte : tant qu'on écrit, rien ne part.

## En pratique

```html
<form action="/inscription" method="post">
  <input name="email" type="email" required>
  <input type="submit" value="Envoyer"> <!-- déclenche l'envoi -->
</form>
```

## Pièges courants

- Oublier que la touche Entrée peut aussi envoyer le formulaire.
- Vérifier le résultat sans attendre la réponse de la page.

## À retenir

- Submit : l'envoi du formulaire.
- Tester aussi ce qui se passe après.
