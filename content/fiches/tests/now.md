---
mot: NOW
titre: "L'instant présent dans les tests"
niveau: 3
voir_aussi: [FREEZE, DATE, TICK, TIMEZONE]
docs:
  - titre: "Jest – Timer Mocks"
    url: https://jestjs.io/docs/timer-mocks
defis:
  - affirmation: "Les fins de mois et les changements d'heure méritent un test à date figée."
    reponse: vrai
    explication: "Ce sont des cas limites classiques."
    phrase: "Tester les fins de mois, d'année et le changement d'heure."
  - affirmation: "Deux appels successifs à `now()` renvoient forcément la même valeur."
    reponse: faux
    explication: "Le temps avance entre les deux."
    phrase: "Comparer deux appels successifs en les supposant égaux."
---

## Définition

`now()` **lit l'heure au moment de l'appel**, donc une valeur différente à chaque lancement. Un test reproductible fige ou injecte cette source de temps.

## Analogie

Une photo d'une horloge : pour comparer, il faut arrêter les aiguilles.

## En pratique

```javascript
beforeEach(() => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date('2026-01-31T12:00:00Z'));
});

afterEach(() => jest.useRealTimers());

test('date figée', () => {
  // Date.now() renvoie l'instant choisi
  expect(Date.now()).toBe(Date.UTC(2026, 0, 31, 12));
});
```

## Pièges courants

- Comparer deux appels successifs en les supposant égaux.
- Oublier de rétablir les vrais minuteurs : les tests suivants héritent de l'horloge factice.

## À retenir

- Injecter une horloge ou figer le temps.
- Tester les fins de mois, d'année et le changement d'heure.
