---
mot: SYNC
titre: "Appel synchrone"
niveau: 3
voir_aussi: [PULL, LAZY]
docs:
  - titre: "MDN – Glossaire asynchrone"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Asynchronous
defis:
  - affirmation: "Un appel synchrone bloque le thread jusqu'à obtenir le résultat."
    reponse: vrai
    explication: "Pendant l'attente, le thread ne peut rien faire d'autre."
    phrase: "Croire qu'un appel synchrone est sans coût : il bloque aussi les autres traitements du même thread."
  - affirmation: "Un appel asynchrone bloque le thread jusqu'à la fin du traitement."
    reponse: faux
    explication: "C'est l'inverse : l'asynchrone rend la main immédiatement."
    phrase: "Confondre synchrone et synchronisation de données : le mot est le même, le sens diffère."
---

## Définition

Un appel **synchrone** bloque le programme jusqu'à obtenir le résultat. À l'inverse, un appel asynchrone rend la main tout de suite et délivre le résultat plus tard.

## Analogie

Attendre à la caisse sans bouger, plutôt que de recevoir un ticket et aller s'asseoir en attendant qu'on vous appelle.

## En pratique

```javascript
const texte = fs.readFileSync("notes.txt", "utf8");
console.log("lu :", texte.length);
```

## Pièges courants

- Croire qu'un appel synchrone est sans coût : il bloque aussi les autres traitements du même thread.
- Confondre synchrone et synchronisation de données : le mot est le même, le sens diffère.

## À retenir

- Un appel synchrone bloque le thread jusqu'au résultat.
- Un appel asynchrone rend la main et délivre le résultat plus tard.
