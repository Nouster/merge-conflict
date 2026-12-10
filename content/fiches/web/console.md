---
mot: CONSOLE
titre: Console du navigateur
niveau: 1
voir_aussi: [DEVTOOLS, JAVASCRIPT, DOM]
docs:
  - titre: MDN – console
    url: https://developer.mozilla.org/fr/docs/Web/API/console
defis:
  - affirmation: "Les visiteurs voient les messages de `console.log` sur la page."
    reponse: faux
    explication: "Ils restent dans les DevTools."
    phrase: "Les messages de la console restent dans les DevTools, invisibles pour les visiteurs."
  - affirmation: "Une erreur JavaScript non rattrapée s'affiche en rouge dans la console."
    reponse: vrai
    explication: "Avec le fichier et la ligne."
    phrase: "Une erreur non rattrapée s'affiche en rouge, avec le fichier et la ligne."
---

## Définition

La **console** est l'onglet des DevTools où s'affichent les **messages** du code (`console.log`), les **erreurs** et les avertissements. On peut aussi y taper du JavaScript pour tester une idée sur la page ouverte.

## Analogie

Le carnet de bord d'un navire : on y note ce qui se passe, l'équipage le lit, pas les passagers.

## En pratique

```javascript
console.log("panier :", panier);
console.error("paiement refusé");   // affiché en rouge
```

## Pièges courants

- Laisser des `console.log` qui affichent des données personnelles en production.
- Ignorer les erreurs rouges de la console quand la page « a l'air de marcher ».

## À retenir

- Les messages de la console restent dans les DevTools, invisibles pour les visiteurs.
- Une erreur non rattrapée s'affiche en rouge, avec le fichier et la ligne.
