---
mot: TOTHROW
titre: Matcher toThrow
niveau: 3
voir_aussi: [THROW, ERROR, EXPECT, ASSERT]
docs:
  - titre: Jest – toThrow
    url: https://jestjs.io/docs/expect#tothrowerror
defis:
  - affirmation: "Pour tester une erreur, on passe une fonction à `expect`."
    reponse: vrai
    explication: "Jest l'appelle lui-même."
    phrase: "Donner à `expect` une fonction."
  - affirmation: "`expect(parse('{')).toThrow()` capture correctement l'erreur."
    reponse: faux
    explication: "L'erreur part avant le matcher."
    phrase: "Écrire `expect(parse('{')).toThrow()` : l'erreur part avant le matcher."
---

## Définition

`toThrow` vérifie **qu'une fonction lève une erreur**, éventuellement d'un type ou avec un message donné. Jest doit recevoir la fonction, pas son résultat.

## Analogie

Vérifier qu'une alarme sonne en ouvrant soi-même la porte devant le gardien.

## En pratique

```javascript
const parse = (texte) => JSON.parse(texte);

test('refuse un JSON invalide', async () => {
  expect(() => parse('{')).toThrow(SyntaxError); // on passe une fonction
  await expect(Promise.reject(new Error('doublon')))
    .rejects.toThrow('doublon');
});
```

## Pièges courants

- Écrire `expect(parse('{')).toThrow()` : l'erreur part avant le matcher.
- Oublier `await` devant `rejects`.

## À retenir

- Donner à `expect` une fonction.
- Pour une promesse, `await expect(p).rejects.toThrow()`.
