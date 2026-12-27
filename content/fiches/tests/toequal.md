---
mot: TOEQUAL
titre: "toEqual"
niveau: 1
voir_aussi: [TOBE, EXPECT, ASSERT, EXPECTED]
docs:
  - titre: "Jest – Expect"
    url: https://jestjs.io/docs/expect
defis:
  - affirmation: "`toEqual` compare le contenu de deux objets."
    reponse: vrai
    explication: "Il parcourt les champs."
    phrase: "`toEqual` compare le contenu, `toBe` compare l'identité."
  - affirmation: "`toBe` réussit pour deux objets distincts au même contenu."
    reponse: faux
    explication: "Il compare les références."
    phrase: "Utiliser `toBe` pour comparer deux objets au même contenu : le test échoue."
---

## Définition

`toEqual` est un matcher de Jest qui **compare le contenu** de deux valeurs, champ par champ. Il sert pour les objets et les tableaux, où deux copies identiques restent deux références différentes.

## Analogie

Comparer deux listes de courses ligne par ligne, même écrites sur deux feuilles.

## En pratique

```javascript
test('compare le contenu', () => {
  const panier = { total: 30, articles: ['pain'] };
  // contenu identique, objets différents
  expect(panier).toEqual({ total: 30, articles: ['pain'] });
});
```

## Pièges courants

- Utiliser `toBe` pour comparer deux objets au même contenu : le test échoue.
- Oublier que `toEqual` ignore les propriétés valant `undefined`.

## À retenir

- `toEqual` compare le contenu, `toBe` compare l'identité.
- `toStrictEqual` est plus sévère que `toEqual`.
