---
mot: REFACTOR
titre: "Refactor"
niveau: 1
voir_aussi: [CODE, GREEN, REVIEW]
docs:
  - titre: "Martin Fowler – Definition of Refactoring"
    url: https://martinfowler.com/bliki/DefinitionOfRefactoring.html
defis:
  - affirmation: "On avance par petits pas, avec les tests au vert."
    reponse: vrai
    explication: "Une erreur se repère alors vite."
    phrase: "Avancer par petits pas, tests au vert."
  - affirmation: "Un refactoring sert à ajouter une fonctionnalité."
    reponse: faux
    explication: "Le comportement ne doit pas changer."
    phrase: "Ajouter une fonctionnalité en même temps qu'on réorganise."
---

## Définition

Refactor, c'est **améliorer la structure du code sans changer son comportement**. Les tests au vert servent de filet pour le faire sans crainte.

## Analogie

Ranger un atelier : les outils changent de place, mais on fabrique toujours les mêmes objets.

## En pratique

```javascript
// avant : const total = (p) => p + p * 0.2;
const TVA = 0.2;
const total = (p) => p * (1 + TVA); // même résultat, plus lisible

test('total inchangé', () => {
  expect(total(100)).toBe(120);
});
```

## Pièges courants

- Ajouter une fonctionnalité en même temps qu'on réorganise.
- Réorganiser sans aucun test pour détecter une régression.

## À retenir

- Même comportement, meilleure structure.
- Avancer par petits pas, tests au vert.
