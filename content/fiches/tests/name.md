---
mot: NAME
titre: "Nom d'un test"
niveau: 1
voir_aussi: [DESCRIBE, DISPLAYNAME, SPEC]
docs:
  - titre: "Guide JUnit"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Le nom d'un test apparaît dans le bilan d'exécution."
    reponse: vrai
    explication: "C'est la première chose lue en cas d'échec."
    phrase: "Le nom s'affiche dans le bilan d'exécution."
  - affirmation: "Des noms comme `test1` suffisent à comprendre un échec."
    reponse: faux
    explication: "Ils ne disent rien du comportement."
    phrase: "Numéroter les tests `test1`, `test2` : l'échec ne dit rien."
---

## Définition

Le nom d'un test **annonce le comportement vérifié** et sa condition. Quand il échoue, on doit comprendre ce qui est cassé sans ouvrir le code.

## Analogie

L'étiquette d'un bocal : « confiture de fraises » aide plus que « bocal 3 ».

## En pratique

```javascript
describe('remise', () => {
  test('retire 10 % à partir de 100 euros', () => { // nom parlant
    const prix = 100;
    expect(prix >= 100 ? prix * 0.9 : prix).toBe(90);
  });
});
```

## Pièges courants

- Numéroter les tests `test1`, `test2` : l'échec ne dit rien.
- Garder un ancien nom après avoir changé ce que le test vérifie.

## À retenir

- Dire le comportement et la condition.
- Le nom s'affiche dans le bilan d'exécution.
