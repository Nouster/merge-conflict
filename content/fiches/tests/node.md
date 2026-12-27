---
mot: NODE
titre: "Node (Node.js)"
niveau: 1
voir_aussi: [SCRIPT, CLI, RUN]
docs:
  - titre: "Jest – testEnvironment"
    url: https://jestjs.io/docs/configuration
defis:
  - affirmation: "Pour simuler un DOM dans Jest, on choisit `jsdom`."
    reponse: vrai
    explication: "L'environnement `jsdom` fournit `window` et `document`."
    phrase: "Pour simuler un DOM dans Jest, on choisit `jsdom`."
  - affirmation: "Dans l'environnement `node` de Jest, `document` est disponible."
    reponse: faux
    explication: "Il n'y a pas de DOM dans cet environnement."
    phrase: "Utiliser `document` dans un test lancé avec l'environnement `node` : il n'existe pas."
---

## Définition

**Node** (Node.js) **exécute du JavaScript hors du navigateur**. Jest et le lanceur Playwright tournent sur lui, depuis le terminal.

## Analogie

Un moteur sorti de la voiture et posé sur un établi : il tourne sans carrosserie.

## En pratique

```javascript
// jest.config.js
module.exports = {
  testEnvironment: 'node', // pas de window ni de document
};
```

## Pièges courants

- Utiliser `document` dans un test lancé avec l'environnement `node` : il n'existe pas.
- Oublier que la version installée peut différer entre son poste et l'intégration continue.

## À retenir

- Node exécute le JavaScript côté machine.
- Pour simuler un DOM dans Jest, on choisit `jsdom`.
