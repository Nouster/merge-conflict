---
mot: SUMMARY
titre: Résumé de la réponse
niveau: 2
voir_aussi: [FEEDBACK, PORTAL]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - reponse: vrai
    affirmation: "Un résumé condense un contenu plus long."
    explication: "Il donne l'essentiel en quelques mots."
    phrase: "Un résumé condense un contenu plus long."
  - reponse: faux
    affirmation: "En HTML, summary contient le texte qui se replie."
    explication: "Le texte placé dans details, et non dans summary, est celui qui se replie."
    phrase: "Le texte placé dans details, et non dans summary, est celui qui se replie."
---

## Définition

Un **résumé** court condense un contenu plus long. En HTML, la balise summary donne le titre cliquable d'un bloc details qui se déplie.

## Analogie

C'est le titre d'un chapitre affiché sur la couverture, avant d'ouvrir le livre.

## En pratique

```html
<details>
  <summary>Voir la réponse</summary>
  <p>{"id": 1}</p>
</details>
```

## Pièges courants

- Le texte placé dans details, et non dans summary, est celui qui se replie.
- Un résumé d'API ne remplace pas la référence complète des paramètres.

## À retenir

- Un résumé condense un contenu plus long.
- En HTML, summary donne le titre cliquable d'un details.
