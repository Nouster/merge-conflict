---
mot: SKIP
titre: "Skip (ignorer un test)"
niveau: 1
voir_aussi: [DISABLED, RUN, TEST]
docs:
  - titre: "pytest – Skip and xfail"
    url: https://docs.pytest.org/en/stable/how-to/skipping.html
defis:
  - affirmation: "Un test ignoré reste visible dans le rapport."
    reponse: vrai
    explication: "Il est compté à part."
    phrase: "Skip = non exécuté mais visible."
  - affirmation: "Ignorer un test qui échoue corrige le problème."
    reponse: faux
    explication: "Le défaut reste présent."
    phrase: "Ignorer un test qui échoue pour faire passer la CI."
---

## Définition

**Skip** **écarte un test de l'exécution** sans le supprimer. Le rapport le signale comme ignoré, pour qu'on pense à le réactiver.

## Analogie

Sauter une étape d'une recette en la marquant d'un post-it.

## En pratique

```javascript
test.skip('export PDF', () => { // ignoré, mais signalé
  expect(true).toBe(false);
});

test('export CSV', () => {
  expect('a;b'.split(';')).toHaveLength(2);
});
```

## Pièges courants

- Ignorer un test qui échoue pour faire passer la CI.
- Oublier d'écrire pourquoi le test est ignoré.

## À retenir

- Skip = non exécuté mais visible.
- Toujours noter la raison.
