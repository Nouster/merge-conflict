---
mot: HOOKS
titre: Hooks
niveau: 1
voir_aussi: []
docs:
- titre: jestjs.io
  url: https://jestjs.io/docs/setup-teardown
defis:
- affirmation: Avant et après.
  reponse: vrai
  explication: Les hooks de test préparent et nettoient autour des tests..
  phrase: Avant et après.
- affirmation: 'Bonne idée : partager un état préparé une seule fois.'
  reponse: faux
  explication: Les tests dépendent de leur ordre.
  phrase: 'Partager un état préparé une seule fois : les tests dépendent de leur ordre.'
---

## Définition

Les **hooks** de test préparent et nettoient autour des tests.

## Analogie

Mettre la table avant le repas et la débarrasser après.

## En pratique

```javascript
beforeEach(() => db.reset()); // avant chaque test
```

## Pièges courants

- Partager un état préparé une seule fois : les tests dépendent de leur ordre.
- Oublier await dans un hook asynchrone : le test démarre trop tôt.

## À retenir

- Avant et après.
- Isoler les tests.
