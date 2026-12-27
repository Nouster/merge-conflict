---
mot: EXPECT
titre: "Expect"
niveau: 1
voir_aussi: [TOBE, TOEQUAL, ASSERT]
docs:
  - titre: "Jest – Expect"
    url: https://jestjs.io/docs/expect
defis:
  - affirmation: "Sans matcher, pas de vérification."
    reponse: vrai
    explication: "`expect` seul ne compare rien."
    phrase: "Sans matcher, pas de vérification."
  - affirmation: "La ligne `expect(x)` seule fait échouer le test si `x` vaut `false`."
    reponse: faux
    explication: "Sans matcher, rien n'est vérifié."
    phrase: "Écrire `expect(x)` sans matcher : rien n'est vérifié."
---

## Définition

`expect` **reçoit la valeur obtenue** et ouvre une assertion. On le complète par un matcher, comme `toBe`, qui décrit l'attendu.

## Analogie

Poser un objet sur la balance avant d'annoncer le poids attendu.

## En pratique

```javascript
test('addition', () => {
  const somme = 1 + 2;
  expect(somme).toBe(3); // valeur obtenue, puis attendu
});
```

## Pièges courants

- Écrire `expect(x)` sans matcher : rien n'est vérifié.
- Oublier `await` devant une assertion asynchrone de Playwright.

## À retenir

- `expect(obtenu).toBe(attendu)`.
- Sans matcher, pas de vérification.
