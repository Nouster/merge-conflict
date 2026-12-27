---
mot: STEPOVER
titre: "Step Over"
niveau: 3
voir_aussi: [DEBUG, BREAKPOINT, STACK, INSPECT]
docs:
  - titre: "VS Code – Debugging"
    url: https://code.visualstudio.com/docs/editor/debugging
defis:
  - affirmation: "Un point d'arrêt dans la fonction appelée interrompt un Step Over."
    reponse: vrai
    explication: "Le débogueur s'y arrête."
    phrase: "Un point d'arrêt à l'intérieur de l'appel arrête quand même."
  - affirmation: "Step Over n'exécute pas la fonction appelée."
    reponse: faux
    explication: "Elle s'exécute entièrement."
    phrase: "Croire que la fonction survolée n'est pas exécutée."
---

## Définition

Step Over **exécute la ligne courante d'un seul coup, sans entrer dans les fonctions qu'elle appelle**. On l'utilise quand l'appel est jugé sûr et que seul son résultat intéresse.

## Analogie

Passer un chapitre connu en ne lisant que sa conclusion.

## En pratique

```javascript
function total(prix) {
  return prix.reduce((a, b) => a + b, 0);
}

test('total', () => {
  debugger; // pause ici si le débogueur est ouvert
  const resultat = total([2, 3]); // Step Over : ne pas entrer dans total
  expect(resultat).toBe(5);
});
```

## Pièges courants

- Croire que la fonction survolée n'est pas exécutée.
- Survoler la fonction fautive, puis chercher le bug après elle.

## À retenir

- Step Over reste au niveau courant, Step Into descend.
- Un point d'arrêt à l'intérieur de l'appel arrête quand même.
