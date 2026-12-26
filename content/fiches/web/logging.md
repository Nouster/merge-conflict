---
mot: LOGGING
titre: "Journalisation"
niveau: 3
voir_aussi: [TIMESTAMP]
docs:
  - titre: "MDN – console"
    url: https://developer.mozilla.org/en-US/docs/Web/API/console
defis:
  - affirmation: "La journalisation enregistre des événements avec un niveau de gravité pour le diagnostic."
    reponse: vrai
    explication: "Le texte de la fiche le dit : La journalisation enregistre des événements avec un niveau de gravité pour le diagnostic."
    phrase: "La journalisation enregistre des événements avec un niveau de gravité pour le diagnostic."
  - affirmation: "Journaliser une erreur l'efface du programme et empêche qu'elle se reproduise."
    reponse: faux
    explication: "Un log ne corrige rien : il garde une trace pour l'analyse."
    phrase: "Laisser des traces de débogage en production : elles noient les vraies erreurs."
---

## Définition

La **journalisation** (logging) enregistre les événements d'un programme avec un niveau de gravité, pour comprendre ce qui s'est passé après coup. En JavaScript, `console.debug`, `console.warn` et `console.error` correspondent à des niveaux différents.

## Analogie

Le journal de bord d'un bateau : on y note chaque événement, avec l'heure.

## En pratique

```javascript
console.debug("panier chargé", { articles: 3 });
console.warn("cache expiré, rechargement");
console.error("échec de l'appel API", 503);
```

## Pièges courants

- Journaliser des données personnelles ou des jetons : les fichiers de logs sont souvent lus par beaucoup de monde.
- Laisser des traces de débogage en production : elles noient les vraies erreurs.

## À retenir

- La journalisation enregistre des événements avec un niveau de gravité pour le diagnostic.
- Les méthodes `console.debug`, `console.warn` et `console.error` correspondent à des niveaux différents.
