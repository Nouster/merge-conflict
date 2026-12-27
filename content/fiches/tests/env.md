---
mot: ENV
titre: "Env"
niveau: 1
voir_aussi: [CLI, SCRIPT, SERVER]
docs:
  - titre: "Node.js – process"
    url: https://nodejs.org/api/process.html
defis:
  - affirmation: "Les secrets doivent rester hors du dépôt."
    reponse: vrai
    explication: "Un fichier `.env` sensible ne se commite pas."
    phrase: "Les secrets restent hors du dépôt."
  - affirmation: "Un `.env` avec des mots de passe peut être commité sans risque."
    reponse: faux
    explication: "Il faut l'ignorer dans Git."
    phrase: "Commiter un fichier `.env` qui contient des mots de passe."
---

## Définition

`env` désigne les **variables d'environnement** : des réglages donnés au programme de l'extérieur. Les tests peuvent ainsi viser un autre serveur sans changer le code.

## Analogie

Le thermostat d'un four : la recette reste la même, on règle l'appareil autour.

## En pratique

```javascript
const url = process.env.BASE_URL ?? 'http://localhost:3000'; // réglage externe

test('utilise une adresse valide', () => {
  expect(url).toMatch(/^https?:/);
});
```

## Pièges courants

- Commiter un fichier `.env` qui contient des mots de passe.
- Modifier une variable dans un test sans la remettre ensuite.

## À retenir

- La configuration vient de l'extérieur.
- Les secrets restent hors du dépôt.
