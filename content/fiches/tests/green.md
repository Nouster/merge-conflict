---
mot: GREEN
titre: "Green (tests au vert)"
niveau: 1
voir_aussi: [RED, PASS, REFACTOR]
docs:
  - titre: "Martin Fowler – Test Driven Development"
    url: https://martinfowler.com/bliki/TestDrivenDevelopment.html
defis:
  - affirmation: "Des tests verts ne prouvent pas l'absence de bug."
    reponse: vrai
    explication: "Seuls les cas écrits sont vérifiés."
    phrase: "Croire que vert veut dire sans bug."
  - affirmation: "En TDD, on s'arrête dès que les tests sont verts, sans rien améliorer."
    reponse: faux
    explication: "Le refactoring suit."
    phrase: "Ensuite vient le refactoring."
---

## Définition

**Green** désigne l'état où **tous les tests passent**. En TDD, on écrit le code le plus simple pour l'atteindre, puis on l'améliore.

## Analogie

Le feu vert : on peut avancer, sans que cela garantisse une route parfaite.

## En pratique

```javascript
const double = (n) => n * 2; // le plus simple qui passe

test('double un nombre', () => {
  expect(double(4)).toBe(8);
});
```

## Pièges courants

- Croire que vert veut dire sans bug.
- Modifier le test pour passer au vert au lieu de corriger le code.

## À retenir

- Vert = les tests écrits passent.
- Ensuite vient le refactoring.
