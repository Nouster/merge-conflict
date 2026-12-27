---
mot: "SPLITTING"
titre: "Code splitting"
niveau: 3
voir_aussi: [SHAKING, ISLAND]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Code_splitting
defis:
  - reponse: vrai
    affirmation: "Un `import()` dynamique crée un point de découpe chargé à la demande."
    explication: "Le module n'est téléchargé qu'au moment de l'appel."
    phrase: "Un `import()` dynamique crée un point de découpe chargé à la demande."
  - reponse: faux
    affirmation: "Un `import` statique en haut de fichier est téléchargé à la demande."
    explication: "Le code découpé est téléchargé seulement quand il est demandé."
    phrase: "Le code découpé est téléchargé seulement quand il est demandé."
---

## Définition

Le **code splitting** découpe le bundle en morceaux, chargés seulement quand l'utilisateur en a besoin. Un `import()` dynamique renvoie une Promise qui se résout avec le module.

## Analogie

Un livre en tomes : on n'apporte que le tome dont on a besoin.

## En pratique

```javascript
button.addEventListener('click', async () => {
  const { render } = await import('./graph.js');
  render(document.body);
});
```

## Pièges courants

- Découper trop finement crée trop de requêtes et ralentit le chargement.
- Un module importé en haut de fichier avec `import` statique n'est pas découpé.

## À retenir

- Un `import()` dynamique crée un point de découpe chargé à la demande.
- Le code découpé est téléchargé seulement quand il est demandé.
