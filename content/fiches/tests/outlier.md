---
mot: OUTLIER
titre: "Valeur aberrante (outlier)"
niveau: 3
voir_aussi: [LATENCY, WARMUP, SAMPLE, AVG]
docs:
  - titre: "hyperfine"
    url: https://github.com/sharkdp/hyperfine
defis:
  - affirmation: "La médiane est peu sensible à une mesure extrême."
    reponse: vrai
    explication: "Elle résiste mieux que la moyenne."
    phrase: "La médiane et les centiles résistent mieux que la moyenne."
  - affirmation: "On peut effacer toute mesure gênante sans l'étudier."
    reponse: faux
    explication: "Elle peut révéler un vrai problème."
    phrase: "Supprimer la mesure gênante sans chercher sa cause."
---

## Définition

Un **outlier** est une **mesure très éloignée des autres**. Dans un benchmark, il signale souvent une perturbation, mais parfois un vrai problème rare.

## Analogie

Un trajet de deux heures parmi des trajets de dix minutes : accident ou détour ?

## En pratique

```javascript
test('la médiane résiste à la valeur extrême', () => {
  const ms = [12, 11, 13, 980, 12].sort((a, b) => a - b);
  expect(ms[2]).toBe(12); // la moyenne, elle, dépasse 200
});
```

## Pièges courants

- Supprimer la mesure gênante sans chercher sa cause.
- Résumer des temps de réponse par la seule moyenne.

## À retenir

- La médiane et les centiles résistent mieux que la moyenne.
- Avant d'écarter un point, on l'explique.
