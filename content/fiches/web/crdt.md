---
mot: CRDT
titre: "CRDT : données répliquées sans conflit"
niveau: 3
voir_aussi: [PUBSUB, SHARED]
docs:
  - titre: "Wikipedia – Conflict-free replicated data type"
    url: https://en.wikipedia.org/wiki/Conflict-free_replicated_data_type
defis:
  - affirmation: "Un CRDT permet à plusieurs copies de converger sans arbitre central."
    reponse: vrai
    explication: "La fusion est conçue pour donner le même résultat dans tout ordre."
    phrase: "La fusion ne demande pas d'arbitre central."
  - affirmation: "Un CRDT évite tous les conflits de sens, donc le résultat est toujours celui voulu."
    reponse: faux
    explication: "Il garantit la convergence des copies, pas que le résultat soit celui qu'on voulait."
    phrase: "Croire que le CRDT évite tous les conflits sémantiques : il garantit la convergence, pas que le résultat soit celui voulu."
---

## Définition

Un **CRDT** (type de donnée répliqué sans conflit) est une structure que plusieurs copies peuvent modifier séparément, puis fusionner sans arbitrage : le résultat est le même quel que soit l'ordre. Yjs ou Automerge s'appuient sur ce principe pour l'édition collaborative.

## Analogie

Des copies d'un carnet de notes partagé : chacun ajoute des lignes hors ligne, et la fusion garde tout sans rien effacer.

## En pratique

```javascript
const a = new Set(['x']);
const b = new Set(['y']);
const fusion = new Set([...a, ...b]);
console.log([...fusion]);
```

## Pièges courants

- Croire que le CRDT évite tous les conflits sémantiques : il garantit la convergence, pas que le résultat soit celui voulu.
- Confondre CRDT et verrou : aucune copie n'attend les autres pour modifier.

## À retenir

- Un CRDT converge : toutes les copies finissent identiques après fusion.
- La fusion ne demande pas d'arbitre central.
