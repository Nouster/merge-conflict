---
mot: "NOT"
titre: "Négation d'assertion (not)"
niveau: 3
voir_aussi: [ASSERT, EXPECT, VISIBLE]
docs:
  - titre: "Jest – Expect"
    url: https://jestjs.io/docs/expect
defis:
  - affirmation: "Une assertion négative peut réussir alors que rien n'a été affiché."
    reponse: vrai
    explication: "D'où l'assertion positive à côté."
    phrase: "Se contenter d'une négation : elle réussit aussi quand la page n'a rien chargé."
  - affirmation: "`.not` se place après le matcher."
    reponse: faux
    explication: "Il le précède."
    phrase: "`.not` inverse le matcher."
---

## Définition

`.not` **inverse l'assertion** qui suit, dans Jest comme dans Playwright. Il vérifie qu'une chose n'est pas là ou n'arrive pas.

## Analogie

Un videur qui contrôle qu'une personne n'est pas sur la liste.

## En pratique

```javascript
test('le panier n\'est plus vide', () => {
  const panier = ['pomme'];
  expect(panier).not.toHaveLength(0); // inverse le matcher
  expect(panier).not.toContain('poire');
});
```

## Pièges courants

- Se contenter d'une négation : elle réussit aussi quand la page n'a rien chargé.
- Vérifier avec `.not` avant que l'action ait eu le temps de se produire.

## À retenir

- `.not` inverse le matcher.
- Associer une assertion positive à la négation.
