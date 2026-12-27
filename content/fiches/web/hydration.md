---
mot: "HYDRATION"
titre: "Hydratation"
niveau: 3
voir_aussi: [SSG, SPA]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/SSR
defis:
  - reponse: vrai
    affirmation: "L'hydratation attache le JavaScript à un HTML déjà affiché par le serveur."
    explication: "Le HTML existe déjà : le JS le rend interactif."
    phrase: "Le HTML arrive avant le JavaScript, mais reste inerte tant que l'hydratation n'est pas finie."
  - reponse: faux
    affirmation: "Pendant l'hydratation, le HTML du serveur est remplacé par une page vide."
    explication: "Le HTML serveur doit rester identique au rendu client pour que l'hydratation réussisse."
    phrase: "Le HTML du serveur et le premier rendu du client doivent être identiques."
---

## Définition

L'**hydratation** est l'étape où le JavaScript reprend un HTML déjà affiché par le serveur et y attache ses écouteurs. Tant qu'elle n'est pas finie, la page se voit mais ne réagit pas.

## Analogie

Comme une vitrine éclairée sans vendeur : le décor est là, mais personne ne sert encore les clients.

## En pratique

```javascript
const app = hydrateRoot(document.getElementById('app'), appElement);
console.log('hydratation terminée', app);
```

## Pièges courants

- Si le HTML serveur ne correspond pas au rendu client, React signale un avertissement dans la console.
- Hydrater une page lourde retarde l'interactivité : le JS arrive après le HTML.

## À retenir

- Le HTML arrive avant le JavaScript, mais reste inerte tant que l'hydratation n'est pas finie.
- Le HTML du serveur et le premier rendu du client doivent être identiques.
