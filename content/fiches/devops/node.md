---
mot: NODE
titre: "Node.js"
niveau: 1
voir_aussi: [VERIFY, CLEAN, JAR]
docs:
  - titre: "nodejs.org – Node.js"
    url: https://nodejs.org/en/learn/getting-started/introduction-to-nodejs
defis:
  - affirmation: "Node.js exécute du JavaScript côté serveur."
    reponse: vrai
    explication: "Il sert aux serveurs comme aux outils de build."
    phrase: "Exécute du JavaScript."
  - affirmation: "Node.js est un langage de programmation."
    reponse: faux
    explication: "Une version différente entre CI et prod crée des surprises."
    phrase: "Node n'est pas un langage : JavaScript en est un, Node l'exécute."
---

## Définition

**Node.js** exécute JavaScript hors du navigateur. Il sert aux serveurs comme aux outils de build.

## Analogie

Le même moteur, sorti de la voiture pour alimenter un atelier.

## En pratique

```bash
node --version
node server.js
```

## Pièges courants

- Node n'est pas un langage : JavaScript en est un, Node l'exécute.
- Une version différente entre CI et prod crée des surprises.

## À retenir

- Exécute du JavaScript.
- Fixer la version.
