---
mot: MIN
titre: "Minimum"
niveau: 3
voir_aussi: [MAX, EDGE, STREAM, RANGE]
docs:
  - titre: "Javadoc – Math"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Math.html
defis:
  - affirmation: "Sans argument, `Math.min` renvoie `Infinity` en JavaScript."
    reponse: vrai
    explication: "C'est l'élément neutre du minimum."
    phrase: "Croire que `Math.min()` sans argument vaut zéro : il renvoie `Infinity`."
  - affirmation: "`Math.min` accepte directement un tableau en JavaScript."
    reponse: faux
    explication: "Il faut l'étaler avec `...`."
    phrase: "Passer un tableau à `Math.min` sans l'étaler, ce qui donne `NaN`."
---

## Définition

**min** **renvoie la plus petite des valeurs**. En test, le minimum d'un intervalle est une valeur limite à vérifier en priorité.

## Analogie

Le premier arrivé au classement des prix : on garde le moins cher.

## En pratique

```javascript
test('garde la plus petite valeur', () => {
  expect(Math.min(2, 7)).toBe(2);
  expect(Math.min(...[4, 9, 2])).toBe(2);
});
```

## Pièges courants

- Passer un tableau à `Math.min` sans l'étaler, ce qui donne `NaN`.
- Croire que `Math.min()` sans argument vaut zéro : il renvoie `Infinity`.

## À retenir

- Tester la valeur minimale et celle juste en dessous.
- Une collection vide demande un cas de test à part.
