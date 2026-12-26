---
mot: WORKER
titre: "Processus de traitement"
niveau: 3
voir_aussi: [CELERY, QUEUE]
docs:
  - titre: "MDN – Worker"
    url: https://developer.mozilla.org/en-US/docs/Web/API/Worker
defis:
  - affirmation: "Un Web Worker n'a pas accès au DOM et communique par messages."
    reponse: vrai
    explication: "La page et le worker échangent uniquement des messages."
    phrase: "Croire qu'un Web Worker accède au DOM : il ne le peut pas, il échange des messages avec la page."
  - affirmation: "postMessage partage la même mémoire entre la page et le worker dans tous les cas."
    reponse: faux
    explication: "Les données sont copiées (structured clone), sauf les objets transférables ou partagés."
    phrase: "Oublier que les données passées par postMessage sont copiées, pas partagées."
---

## Définition

Un **worker** est un processus ou un thread qui consomme les tâches d'une file et les exécute, en parallèle du programme principal. Dans le navigateur, un Web Worker calcule sans bloquer l'interface.

## Analogie

Un cuisinier de la brigade qui prend les commandes sur le passe-plat, pendant que le chef reste en salle.

## En pratique

```javascript
const calcul = new Worker("calcul.js");
calcul.postMessage({ n: 40 });
calcul.onmessage = (e) => console.log(e.data);
```

## Pièges courants

- Croire qu'un Web Worker accède au DOM : il ne le peut pas, il échange des messages avec la page.
- Oublier que les données passées par postMessage sont copiées, pas partagées.

## À retenir

- Un Web Worker n'a pas accès au DOM.
- Les données envoyées par postMessage sont copiées.
