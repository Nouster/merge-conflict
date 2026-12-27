---
mot: MAP
titre: MAP
niveau: 1
voir_aussi: [OBJECT, ARRAY]
docs:
  - titre: "MDN – Map"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
defis:
  - affirmation: "Une Map accepte des clés de n'importe quel type."
    reponse: vrai
    explication: "Un objet, lui, ne garde que des clés texte ou symbole."
    phrase: "Une Map accepte des clés de tout type ; un objet n'accepte que du texte ou des symboles."
  - affirmation: "map[clé] lit la valeur d'une Map, comme un objet."
    reponse: faux
    explication: "Une Map se lit avec get() ; la notation crochets ne lit pas ses valeurs."
    phrase: "Utiliser map[clé] comme sur un objet : cela ne lit pas la valeur, il faut .get()."
---

## Définition

Une **Map** est une collection de paires clé-valeur qui garde l'ordre d'insertion. Contrairement à un objet, ses clés peuvent être de n'importe quel type.

## Analogie

Un annuaire où la clé peut être une photo, pas seulement un nom.

## En pratique

```javascript
const scores = new Map();
scores.set('Ada', 42);
console.log(scores.get('Ada')); // 42
```

## Pièges courants

- Lire une clé absente d'une Map renvoie undefined, sans erreur.
- Utiliser map[clé] comme sur un objet : cela ne lit pas la valeur, il faut .get().

## À retenir

- Une Map s'utilise avec set(), get(), has() et delete().
- Une Map accepte des clés de tout type ; un objet n'accepte que du texte ou des symboles.
