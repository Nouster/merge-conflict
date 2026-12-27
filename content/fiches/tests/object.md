---
mot: OBJECT
titre: "Objet"
niveau: 3
voir_aussi: [CLASS, TOEQUAL, SAME]
docs:
  - titre: "Jest – Expect"
    url: https://jestjs.io/docs/expect
defis:
  - affirmation: "Deux objets au contenu identique peuvent échouer avec `toBe`."
    reponse: vrai
    explication: "Ce sont deux références."
    phrase: "`toBe` compare l'identité."
  - affirmation: "En JavaScript, `typeof null` renvoie `'null'`."
    reponse: faux
    explication: "Il renvoie `'object'`."
    phrase: "Croire que `typeof null` donne `'null'` : le résultat est `'object'`."
---

## Définition

Un **objet** regroupe des données et parfois des comportements, et possède **une identité propre**. En test, il faut choisir : comparer son contenu (`toEqual`) ou sa référence (`toBe`).

## Analogie

Deux billets de même valeur : même contenu, mais deux billets distincts.

## En pratique

```javascript
test('contenu ou identité', () => {
  const a = { id: 7, nom: 'Ada' };
  const b = { id: 7, nom: 'Ada' };
  expect(a).toEqual(b);      // même contenu
  expect(a).not.toBe(b);     // deux objets distincts
  expect(a).toEqual(expect.objectContaining({ id: 7 }));
});
```

## Pièges courants

- Utiliser `toBe` pour comparer le contenu de deux objets.
- Croire que `typeof null` donne `'null'` : le résultat est `'object'`.

## À retenir

- `toEqual` compare le contenu.
- `toBe` compare l'identité.
