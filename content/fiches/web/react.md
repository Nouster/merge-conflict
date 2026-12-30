---
mot: REACT
titre: React
niveau: 3
voir_aussi: []
docs:
- titre: Documentation React
  url: https://react.dev/learn
defis:
- affirmation: L'interface React se déduit de l'état des composants.
  reponse: vrai
  explication: Changer l'état par sa fonction de mise à jour provoque un nouveau rendu.
  phrase: Changer l'état par sa fonction de mise à jour provoque un nouveau rendu.
- affirmation: On peut modifier directement la variable d'état pour mettre l'écran à jour.
  reponse: faux
  explication: Passer par la fonction de mise à jour pour déclencher le rendu.
  phrase: 'Modifier l''état directement : passer par la fonction de mise à jour pour déclencher le rendu.'
---

## Définition

React est **une bibliothèque qui décrit l'interface avec des composants** en fonction de leur état. Quand l'état change, elle met à jour le DOM à votre place.

## Analogie

Un tableau d'affichage de gare, on change la donnée et les lettres concernées se réécrivent seules.

## En pratique

```text
import { useState } from 'react';
export function Compteur() {
  const [n, setN] = useState(0); // état qui déclenche un nouveau rendu
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}
```

## Pièges courants

- Modifier l'état directement : passer par la fonction de mise à jour pour déclencher le rendu.
- Omettre l'attribut key dans une liste : donner à chaque élément une clé stable.

## À retenir

- Changer l'état par sa fonction de mise à jour provoque un nouveau rendu.
- Chaque élément d'une liste reçoit une clé stable.
