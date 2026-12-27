---
mot: EMBED
titre: Balise embed
niveau: 2
voir_aussi: [COMPONENT, FORMAT]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/embed
defis:
  - reponse: vrai
    affirmation: "La balise embed affiche un contenu externe, comme un PDF."
    explication: "Elle sert à intégrer une ressource dans la page."
    phrase: "La balise embed affiche un contenu externe, comme un PDF."
  - reponse: faux
    affirmation: "La balise embed peut contenir un texte de secours entre ses balises."
    explication: "Elle est vide : aucun contenu ne se place entre ses balises."
    phrase: "L'attribut type indique le format du fichier affiché ; sans lui le navigateur devine."
---

## Définition

La balise **embed** affiche un contenu externe, comme un PDF, à l'emplacement où elle est placée. C'est une balise vide : elle ne reçoit aucun contenu entre ses balises.

## Analogie

C'est une fenêtre découpée dans le mur : on voit ce qui est derrière, sans le déplacer.

## En pratique

```html
<embed src="rapport.pdf" type="application/pdf" width="600" height="400">
<embed src="carte.svg" type="image/svg+xml">
```

## Pièges courants

- L'attribut type indique le format du fichier affiché ; sans lui le navigateur devine.
- Elle est vide : aucun contenu ne se place entre ses balises.

## À retenir

- La balise embed affiche un contenu externe, comme un PDF.
- Elle n'accepte aucun contenu entre ses balises.
