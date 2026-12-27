---
mot: SERIALIZER
titre: "Sérialiseur"
niveau: 3
voir_aussi: [SNAPSHOT, JSON, FORMAT, DATE]
docs:
  - titre: "Jest – Configuration snapshotSerializers"
    url: https://jestjs.io/docs/configuration#snapshotserializers-arraystring
defis:
  - affirmation: "`expect.any(Date)` peut aussi stabiliser un snapshot."
    reponse: vrai
    explication: "C'est un matcher de propriété."
    phrase: "Les matchers de propriété, comme `expect.any(Date)`, sont une autre option."
  - affirmation: "On peut mettre à jour les snapshots avec `-u` sans les relire."
    reponse: faux
    explication: "Une régression serait enregistrée."
    phrase: "Mettre à jour les snapshots avec `-u` sans relire la différence."
---

## Définition

Un sérialiseur **transforme un objet en une représentation écrite**. Dans les snapshots, il permet de masquer les valeurs qui changent d'un lancement à l'autre.

## Analogie

Un greffier qui note toujours dans le même ordre et laisse l'heure en blanc.

## En pratique

```javascript
expect.addSnapshotSerializer({
  // ne s'applique qu'aux objets Date
  test: (v) => v instanceof Date,
  serialize: () => '<date>',
});

test('commande', () => {
  expect({ id: 1, creeLe: new Date() }).toMatchSnapshot();
});
```

## Pièges courants

- Masquer tant de champs que le snapshot ne vérifie plus rien.
- Mettre à jour les snapshots avec `-u` sans relire la différence.

## À retenir

- Il stabilise la sortie comparée.
- Les matchers de propriété, comme `expect.any(Date)`, sont une autre option.
