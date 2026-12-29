---
mot: MODULE
titre: Module pattern
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Module pattern
  url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures
defis:
- affirmation: Une variable de la fermeture reste inaccessible de l'extérieur.
  reponse: vrai
  explication: La fermeture conserve l'état privé.
  phrase: La fermeture conserve l'état privé.
- affirmation: Une variable globale reste privée au module.
  reponse: faux
  explication: Le garder dans la portée de la fonction.
  phrase: 'Déclarer l''état en variable globale : le garder dans la portée de la fonction.'
---

## Définition

Le patron Module **enferme un état privé dans une fermeture et n'expose qu'une interface choisie**. Il évite de polluer l'espace global et protège les données.

## Analogie

Un distributeur montre ses boutons et garde sa caisse à l'intérieur.

## En pratique

```javascript
const counter = (() => {
  let count = 0; // privé, invisible de l'extérieur
  return {
    increment: () => ++count,
  };
})();
```

## Pièges courants

- Déclarer l'état en variable globale : le garder dans la portée de la fonction.
- Exposer tout l'objet interne : ne retourner que les fonctions utiles.

## À retenir

- La fermeture conserve l'état privé.
- Seul ce qui est retourné est public.
