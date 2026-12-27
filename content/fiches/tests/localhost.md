---
mot: LOCALHOST
titre: "localhost"
niveau: 2
voir_aussi: [SERVER, URL, BROWSER]
docs:
  - titre: "MDN – Localhost"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Localhost
defis:
  - affirmation: "Il vaut mieux pouvoir changer l'adresse de l'application testée."
    reponse: vrai
    explication: "La même suite tourne alors contre plusieurs environnements."
    phrase: "Rendre l'adresse testée configurable."
  - affirmation: "Dans un conteneur, `localhost` désigne la machine hôte."
    reponse: faux
    explication: "Il désigne le conteneur lui-même."
    phrase: "Croire que `localhost` dans un conteneur désigne la machine hôte."
---

## Définition

**localhost** désigne **la machine elle-même**, en général à l'adresse `127.0.0.1`. Le trafic ne sort pas sur le réseau : c'est l'adresse habituelle de l'application testée.

## Analogie

Se laisser un mot sur son propre bureau : il ne passe pas par la poste.

## En pratique

```javascript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: { baseURL: 'http://localhost:3000' },
  webServer: { command: 'npm run dev', url: 'http://localhost:3000' },
});
```

## Pièges courants

- Croire que `localhost` dans un conteneur désigne la machine hôte.
- Laisser une adresse `localhost` en dur dans des tests lancés ailleurs.

## À retenir

- `localhost` = soi-même.
- Rendre l'adresse testée configurable.
