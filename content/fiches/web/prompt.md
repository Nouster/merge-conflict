---
mot: PROMPT
titre: PROMPT
niveau: 1
voir_aussi: [ALERT, FORM]
docs:
  - titre: "MDN – Window.prompt()"
    url: https://developer.mozilla.org/en-US/docs/Web/API/Window/prompt
defis:
  - affirmation: "prompt() renvoie null si l'utilisateur annule."
    reponse: vrai
    explication: "Un bouton Annuler donne null, pas une chaîne vide."
    phrase: "prompt() renvoie toujours une chaîne, ou null si l'on annule."
  - affirmation: "Le texte renvoyé par prompt() peut être utilisé comme un nombre sans conversion."
    reponse: faux
    explication: "Il reste une chaîne : '2' + 1 donne '21'."
    phrase: "Oublier que le résultat est du texte : '2' + 1 donne '21'."
---

## Définition

**prompt()** affiche une boîte de dialogue qui demande une saisie texte, et renvoie ce que l'utilisateur a tapé. Elle bloque le script tant qu'elle est ouverte.

## Analogie

Un guichet où l'on pose une question et attend la réponse écrite avant de continuer.

## En pratique

```javascript
const nom = window.prompt('Ton prénom ?');
console.log(nom);
```

## Pièges courants

- Oublier que le résultat est du texte : '2' + 1 donne '21'.
- Croire qu'annuler renvoie une chaîne vide : prompt renvoie null.

## À retenir

- prompt() renvoie toujours une chaîne, ou null si l'on annule.
- prompt() bloque le script tant que la boîte est ouverte.
