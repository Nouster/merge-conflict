---
mot: TOCONTAIN
titre: Matcher toContain
niveau: 3
voir_aussi: [TOEQUAL, TOBE, CONTAINS, ARRAY]
docs:
  - titre: Jest – toContain
    url: https://jestjs.io/docs/expect#tocontainitem
defis:
  - affirmation: "Pour comparer des objets par leur contenu, on utilise `toContainEqual`."
    reponse: vrai
    explication: "`toContain` compare avec `===`."
    phrase: "Pour des objets, utiliser `toContainEqual`."
  - affirmation: "`toContain` reconnaît un objet différent mais de même contenu."
    reponse: faux
    explication: "La référence doit être identique."
    phrase: "Utiliser `toContain` sur des objets : la référence doit être la même."
---

## Définition

`toContain` vérifie **qu'un élément figure dans un tableau ou qu'un texte en contient un autre**. Les éléments sont comparés avec `===`.

## Analogie

Chercher un nom précis sur une liste d'invités.

## En pratique

```javascript
test('rôles et message', () => {
  expect(['admin', 'lecteur']).toContain('admin');
  expect('erreur 404 : introuvable').toContain('404'); // sous-chaîne
  expect([{ id: 1 }]).toContainEqual({ id: 1 });       // même contenu
});
```

## Pièges courants

- Utiliser `toContain` sur des objets : la référence doit être la même.
- Passer un booléen de `includes` à `toBe` : le message d'échec devient pauvre.

## À retenir

- `toContain` marche sur tableaux et chaînes.
- Pour des objets, utiliser `toContainEqual`.
