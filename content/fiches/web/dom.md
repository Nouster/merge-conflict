---
mot: DOM
titre: DOM
niveau: 1
voir_aussi: [HTML, JAVASCRIPT, DEVTOOLS]
docs:
  - titre: MDN – Introduction au DOM
    url: https://developer.mozilla.org/fr/docs/Web/API/Document_Object_Model/Introduction
defis:
  - affirmation: "Le DOM est le fichier HTML tel qu'il a été envoyé."
    reponse: faux
    explication: "C'est un arbre vivant, que JavaScript modifie."
    phrase: "Le DOM est un arbre vivant, construit à partir du HTML et modifié par JavaScript."
  - affirmation: "L'onglet Éléments des DevTools montre le DOM, pas le source."
    reponse: vrai
    explication: "Il reflète les changements faits par JavaScript."
    phrase: "L'onglet Éléments des DevTools montre le DOM, pas le fichier reçu."
---

## Définition

Le **DOM** (Document Object Model) est **l'arbre d'objets** que le navigateur construit à partir du HTML. Chaque balise devient un nœud. JavaScript lit et modifie cet arbre, et la page se met à jour à l'écran.

## Analogie

Un arbre généalogique : chaque élément a un parent et des enfants.

## En pratique

```javascript
const titre = document.querySelector("h1");
titre.textContent = "Nouveau titre";   // la page change aussitôt
```

## Pièges courants

- Chercher dans « Afficher le source » un élément ajouté par JavaScript : il n'y est pas.
- Modifier le DOM nœud par nœud dans une grande boucle, et ralentir la page.

## À retenir

- Le DOM est un arbre vivant, construit à partir du HTML et modifié par JavaScript.
- L'onglet Éléments des DevTools montre le DOM, pas le fichier reçu.
