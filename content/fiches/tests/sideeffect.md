---
mot: SIDEEFFECT
titre: "Effet de bord"
niveau: 3
voir_aussi: [STATE, MOCK, ISOLATE]
docs:
  - titre: "Java Language Specification – Expressions"
    url: https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html
defis:
  - affirmation: "Une fonction sans effet de bord est plus simple à tester."
    reponse: vrai
    explication: "Entrées, sortie, rien d'autre."
    phrase: "Une fonction pure se teste sans préparation."
  - affirmation: "Partager un état entre tests est sans conséquence sur leur résultat."
    reponse: faux
    explication: "L'ordre se met à compter."
    phrase: "Partager un état entre tests : le résultat dépend de l'ordre."
---

## Définition

Un **effet de bord** est **ce qu'une fonction change en plus de renvoyer une valeur** : variable, fichier, base, réseau. Il rend les tests sensibles à l'ordre et demande souvent des doublures.

## Analogie

Demander l'heure à une personne qui en profite pour avancer votre montre.

## En pratique

```javascript
let total = 0;
const ajouter = (x) => (total += x);    // effet de bord sur total
const somme = (a, b) => a + b;          // fonction pure

test('la fonction pure ne dépend que de ses entrées', () => {
  expect(somme(2, 3)).toBe(5);
  expect(somme(2, 3)).toBe(5);
});
```

## Pièges courants

- Cacher une modification dans une méthode nommée comme une simple lecture.
- Partager un état entre tests : le résultat dépend de l'ordre.

## À retenir

- Une fonction pure se teste sans préparation.
- Isoler les effets aux bords du programme.
