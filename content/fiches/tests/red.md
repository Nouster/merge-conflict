---
mot: RED
titre: "Red (rouge)"
niveau: 1
voir_aussi: [GREEN, REFACTOR, FAIL]
docs:
  - titre: "JUnit 5 – Guide utilisateur"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Lire le message d'échec avant de coder."
    reponse: vrai
    explication: "Il confirme que le test échoue pour la bonne raison."
    phrase: "Lire le message d'échec avant de coder."
  - affirmation: "En TDD, on écrit tout le code avant de voir le test échouer."
    reponse: faux
    explication: "Le test rouge vient d'abord."
    phrase: "Écrire tout le code avant le test, qui n'est alors jamais vu en échec."
---

## Définition

En TDD, **red** est l'étape où l'on **écrit un test qui échoue** avant le code. Ce premier échec prouve que le test sait détecter l'absence du comportement.

## Analogie

Tester un détecteur de fumée : on vérifie d'abord qu'il sait sonner.

## En pratique

```javascript
test('double 2', () => {
  expect(double(2)).toBe(4); // rouge : double() n'existe pas encore
});
```

## Pièges courants

- Écrire tout le code avant le test, qui n'est alors jamais vu en échec.
- Accepter un rouge dû à une faute de frappe au lieu du comportement manquant.

## À retenir

- Rouge, puis vert, puis refactoring.
- Lire le message d'échec avant de coder.
