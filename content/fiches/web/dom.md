---
mot: DOM
titre: DOM (Document Object Model)
niveau: 2
voir_aussi: []
docs:
- titre: Documentation DOM (Document Object Model)
  url: https://developer.mozilla.org/fr/docs/Web/API/Document_Object_Model
defis:
- affirmation: Le DOM est un arbre en mémoire que l'on peut changer sans toucher au fichier reçu.
  reponse: vrai
  explication: Le DOM est un arbre d'objets que les scripts peuvent modifier.
  phrase: Le DOM est un arbre d'objets que les scripts peuvent modifier.
- affirmation: Le DOM est le fichier HTML tel que le serveur l'a envoyé.
  reponse: faux
  explication: C'est un arbre en mémoire que les scripts peuvent modifier.
  phrase: 'Croire que le DOM est le fichier HTML reçu : c''est un arbre en mémoire que les scripts peuvent modifier.'
---

## Définition

Le DOM est la **représentation de la page en arbre d'objets**, construite par le navigateur à partir du HTML. JavaScript passe par lui pour lire et modifier ce qui est affiché sans recharger la page.

## Analogie

Une maquette de maison faite de pièces démontables, tirée du plan : on déplace une pièce sans redessiner le plan.

## En pratique

```javascript
const titre = document.querySelector('h1');
titre.textContent = 'Bonjour'; // modifie l'arbre, pas le fichier HTML
const li = document.createElement('li');
li.textContent = 'Nouvel élément';
document.querySelector('ul').append(li);
```

## Pièges courants

- Croire que le DOM est le fichier HTML reçu : c'est un arbre en mémoire que les scripts peuvent modifier.
- Insérer une saisie avec innerHTML : textContent l'affiche comme du texte et évite l'injection de script.

## À retenir

- Le DOM est un arbre d'objets que les scripts peuvent modifier.
- textContent insère du texte sans interpréter de HTML.
