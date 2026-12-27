---
mot: SUBJECT
titre: "Subject under test"
niveau: 2
voir_aussi: [TEST, ASSERT, MOCK, FAKE]
docs:
  - titre: "Google Truth"
    url: https://truth.dev/
defis:
  - affirmation: "Les dépendances du sujet testé peuvent être remplacées par des doublures."
    reponse: vrai
    explication: "Le sujet, lui, reste le vrai code."
    phrase: "Le sujet est réel ; ses dépendances peuvent être doublées."
  - affirmation: "Il est normal de remplacer le sujet testé par un mock."
    reponse: faux
    explication: "On ne testerait alors que la doublure."
    phrase: "Remplacer par une doublure l'objet qu'on est censé tester."
---

## Définition

Le **subject** under test est **l'objet ou la fonction que le test met à l'épreuve**. Tout le reste (dépendances, données) n'est là que pour l'amener dans la situation voulue.

## Analogie

Chez le médecin, le patient est examiné ; la table et le stéthoscope ne servent qu'à l'examen.

## En pratique

```javascript
test('applique la remise', () => {
  const tarifs = { remise: () => 10 };          // doublure
  const panier = { total: (prix) => prix - tarifs.remise() };
  const subject = panier;                        // ce qu'on teste
  expect(subject.total(50)).toBe(40);
});
```

## Pièges courants

- Remplacer par une doublure l'objet qu'on est censé tester.
- Exercer plusieurs sujets dans un même test : l'échec devient ambigu.

## À retenir

- Le sujet est réel ; ses dépendances peuvent être doublées.
- Un test, un sujet.
