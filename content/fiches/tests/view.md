---
mot: VIEW
titre: "View (vue)"
niveau: 1
voir_aussi: [MODEL, PAGE]
docs:
  - titre: "MDN – MVC"
    url: https://developer.mozilla.org/en-US/docs/Glossary/MVC
defis:
  - affirmation: "Séparer la vue de la logique facilite les tests."
    reponse: vrai
    explication: "Les règles se testent seules."
    phrase: "Séparée de la logique, elle laisse tester les règles sans écran."
  - affirmation: "La vue est le bon endroit pour les calculs métier."
    reponse: faux
    explication: "Ils vont dans la logique."
    phrase: "Mettre des calculs métier dans la vue."
---

## Définition

La **view** est la partie d'une application qui **affiche les données à l'utilisateur**. Séparée de la logique, elle laisse tester les règles sans écran.

## Analogie

La vitrine d'un magasin : elle montre les produits, elle ne les fabrique pas.

## En pratique

```javascript
const vue = (nom) => `<h1>Bonjour ${nom}</h1>`; // la vue affiche

test('affiche le nom', () => {
  expect(vue('Ada')).toContain('Ada');
});
```

## Pièges courants

- Mettre des calculs métier dans la vue.
- Tester toute la logique à travers l'écran.

## À retenir

- La vue affiche, elle ne décide pas.
- Les règles se testent sans écran.
