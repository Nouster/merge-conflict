---
mot: FORKS
titre: Forks (processus de test)
niveau: 2
voir_aussi: [THREAD, RUNNER, MEMORY, ISOLATE]
docs:
  - titre: Vitest – pool
    url: https://vitest.dev/config/pool
defis:
  - affirmation: "Chaque processus fils a sa propre mémoire."
    reponse: vrai
    explication: "Les variables globales ne se partagent pas."
    phrase: "Chaque processus fils a sa propre mémoire."
  - affirmation: "Des processus séparés isolent aussi la base de données."
    reponse: faux
    explication: "La base reste une ressource partagée."
    phrase: "Les ressources externes restent communes."
---

## Définition

Les forks sont **des processus fils dédiés à l'exécution des tests**, chacun avec sa propre mémoire. Ils isolent mieux que des threads, au prix d'un démarrage plus lourd.

## Analogie

Plusieurs cuisines séparées plutôt que plusieurs cuisiniers autour du même plan de travail.

## En pratique

```javascript
const { defineConfig } = require('vitest/config');

module.exports = defineConfig({
  test: {
    pool: 'forks', // un processus fils par exécutant
  },
});
```

## Pièges courants

- Partager un fichier ou un port entre processus et s'étonner des collisions.
- Croire que des processus séparés isolent aussi la base de données.

## À retenir

- Chaque processus fils a sa propre mémoire.
- Les ressources externes restent communes.
