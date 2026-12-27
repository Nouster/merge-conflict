---
mot: INPUT
titre: "Entrée"
niveau: 1
voir_aussi: [OUTPUT, VALUE, DATA, EXPECTED]
docs:
  - titre: "MDN – input"
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input
defis:
  - affirmation: "Un test choisit une entrée puis compare la sortie à l'attendu."
    reponse: vrai
    explication: "C'est le schéma de base."
    phrase: "Même entrée, même résultat attendu."
  - affirmation: "Une seule entrée normale suffit toujours."
    reponse: faux
    explication: "Le vide et le négatif comptent aussi."
    phrase: "Ne tester qu'une entrée « normale » et oublier le vide ou le négatif."
---

## Définition

L'**entrée** (input) est **la donnée fournie** au code ou à l'écran. Un test choisit l'entrée, lance le code, puis compare la sortie au résultat attendu.

## Analogie

Les ingrédients mis dans la recette avant de goûter le plat.

## En pratique

```javascript
test('double l\'entrée', () => {
  const double = (n) => n * 2;
  const input = 21;              // la donnée d'entrée
  expect(double(input)).toBe(42);
});
```

## Pièges courants

- Ne tester qu'une entrée « normale » et oublier le vide ou le négatif.
- Tirer des entrées au hasard sans pouvoir rejouer le test.

## À retenir

- Même entrée, même résultat attendu.
- Les entrées extrêmes sont les plus instructives.
