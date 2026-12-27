---
mot: FLAG
titre: "Flag (drapeau)"
niveau: 1
voir_aussi: [OPTION, BOOLEAN, CLI]
docs:
  - titre: "Jest – CLI Options"
    url: https://jestjs.io/docs/cli
defis:
  - affirmation: "Un flag booléen se teste activé et désactivé."
    reponse: vrai
    explication: "Les deux chemins existent."
    phrase: "Tester les deux états."
  - affirmation: "Il suffit de tester un flag à l'état activé."
    reponse: faux
    explication: "L'autre chemin peut être cassé."
    phrase: "Ne tester que l'état activé."
---

## Définition

Un **flag** est un **indicateur qui active un comportement** : un booléen dans le code, ou un argument comme `--coverage`. Il change l'exécution sans réécrire le programme.

## Analogie

Le drapeau d'une boîte aux lettres : levé ou baissé, il change ce qu'on fait.

## En pratique

```javascript
const prix = (total, promo) => (promo ? total - 5 : total); // promo est le flag

test('les deux états', () => {
  expect(prix(20, true)).toBe(15);
  expect(prix(20, false)).toBe(20);
});
```

## Pièges courants

- Ne tester que l'état activé.
- Garder pour toujours des flags devenus inutiles.

## À retenir

- Un flag active ou coupe un comportement.
- Tester les deux états.
