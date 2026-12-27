---
mot: CUSTOM
titre: "Custom matcher"
niveau: 2
voir_aussi: [EXPECT, ASSERTION, ANNOTATION]
docs:
  - titre: "Jest – Expect"
    url: https://jestjs.io/docs/expect
defis:
  - affirmation: "Avec Jest, `expect.extend` permet d'ajouter ses propres matchers."
    reponse: vrai
    explication: "Ils s'emploient comme les matchers fournis."
    phrase: "`expect.extend` ajoute un matcher."
  - affirmation: "Le message d'échec d'un matcher maison n'a aucune importance."
    reponse: faux
    explication: "C'est lui qui aide à comprendre l'échec."
    phrase: "Oublier un message clair : l'échec devient illisible."
---

## Définition

**Custom** désigne ce qui est **fait maison**, en plus de ce que fournit l'outil. Avec `expect.extend`, une équipe crée son propre matcher qui parle le vocabulaire du métier.

## Analogie

Un tampon gravé à son nom : on l'a fait fabriquer parce que ceux du magasin ne disaient pas assez.

## En pratique

```javascript
expect.extend({
  toBePositive(valeur) {
    const pass = valeur > 0;
    return { pass, message: () => `valeur reçue : ${valeur}` };
  },
});

test('total', () => {
  expect(12).toBePositive(); // matcher de l'équipe
});
```

## Pièges courants

- Écrire un matcher qui cache plusieurs vérifications sans rapport.
- Oublier un message clair : l'échec devient illisible.

## À retenir

- `expect.extend` ajoute un matcher.
- Un bon matcher explique pourquoi il échoue.
