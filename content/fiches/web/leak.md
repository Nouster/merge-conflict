---
mot: LEAK
titre: "Fuite mémoire"
niveau: 3
voir_aussi: [SNAPSHOT]
docs:
  - titre: "Wikipédia – Fuite de mémoire"
    url: https://en.wikipedia.org/wiki/Memory_leak
defis:
  - affirmation: "Une fuite mémoire se traduit par une consommation qui grimpe sans jamais redescendre."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Une fuite mémoire se traduit par une consommation qui grimpe sans jamais redescendre."
    phrase: "Une fuite mémoire se traduit par une consommation qui grimpe sans jamais redescendre."
  - affirmation: "Un ramasse-miettes libère toujours la mémoire des objets devenus inutiles, même référencés."
    reponse: faux
    explication: "Un objet encore référencé reste en mémoire, même inutile."
    phrase: "Croire que le ramasse-miettes supprime tout : un objet gardé dans une variable globale ou un tableau reste en mémoire."
---

## Définition

Une **fuite mémoire** (memory leak) est de la mémoire réservée et jamais libérée, si bien que la consommation grimpe sans jamais redescendre. Un ramasse-miettes ne peut pas récupérer un objet encore référencé, même inutile.

## Analogie

Un robinet qui coule dans une pièce : l'eau s'accumule jusqu'à déborder.

## En pratique

```javascript
const cache = [];
setInterval(() => cache.push(new Array(1e6).fill(0)), 1000);
```

## Pièges courants

- Croire que le ramasse-miettes supprime tout : un objet gardé dans une variable globale ou un tableau reste en mémoire.
- Lire la mémoire à un seul instant : une fuite se voit dans la tendance sur plusieurs mesures.

## À retenir

- Une fuite mémoire se traduit par une consommation qui grimpe sans jamais redescendre.
- Une référence oubliée dans un tableau ou un écouteur empêche la libération de l'objet.
