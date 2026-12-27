---
mot: LOOP
titre: "Loop (boucle)"
niveau: 1
voir_aussi: [CASE, ARRAY, TEST]
docs:
  - titre: "MDN – Boucles et itérations"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration
defis:
  - affirmation: "Un nom différent par cas aide à lire l'échec."
    reponse: vrai
    explication: "Le rapport montre quelle donnée a échoué."
    phrase: "Un nom différent par cas aide à lire l'échec."
  - affirmation: "Avec une boucle dans un seul test, les cas suivants sont vérifiés après un échec."
    reponse: faux
    explication: "Le premier échec arrête le test."
    phrase: "Mettre la boucle dans un seul test : le premier échec masque les cas suivants."
---

## Définition

Une **loop** **répète des instructions** tant qu'une condition tient ou pour chaque élément. Autour d'une déclaration de test, elle crée un test par donnée.

## Analogie

Faire le tour des tables en servant chacune de la même façon.

## En pratique

```javascript
for (const [a, attendu] of [[1, 2], [3, 6]]) {
  test(`double de ${a}`, () => {
    expect(a * 2).toBe(attendu); // un test par donnée
  });
}
```

## Pièges courants

- Mettre la boucle dans un seul test : le premier échec masque les cas suivants.
- Donner le même nom à tous les tests générés.

## À retenir

- Une boucle autour de `test` crée plusieurs tests.
- Un nom différent par cas aide à lire l'échec.
