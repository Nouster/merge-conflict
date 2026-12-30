---
mot: WATCH
titre: "Mode surveillance"
niveau: 3
voir_aussi: [MINIFY]
docs:
  - titre: "TypeScript – Options du compilateur"
    url: https://www.typescriptlang.org/docs/handbook/compiler-options.html
defis:
  - affirmation: "Le mode watch relance une tâche à chaque modification d'un fichier surveillé."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Le mode watch relance une tâche à chaque modification d'un fichier surveillé."
    phrase: "Le mode watch relance une tâche à chaque modification d'un fichier surveillé."
  - affirmation: "Le mode watch ne tourne qu'une seule fois puis s'arrête."
    reponse: faux
    explication: "Il reste actif et relance la tâche à chaque changement."
    phrase: "Confondre watch et un déclencheur ponctuel : `--watch` relance en boucle, une seule exécution se fait sans cette option."
---

## Définition

Le mode **watch** relance automatiquement une tâche (compilation, tests, serveur) chaque fois qu'un fichier surveillé change. Il évite de relancer la commande à la main après chaque sauvegarde.

## Analogie

Un détecteur de mouvement : il réagit dès qu'il voit un changement, sans qu'on le relance.

## En pratique

```bash
tsc -p tsconfig.json --watch
npx jest --watch
```

## Pièges courants

- Oublier que watch tourne en continu : il consomme des ressources et doit être arrêté (Ctrl+C) à la fin.
- Confondre watch et un déclencheur ponctuel : `--watch` relance en boucle, une seule exécution se fait sans cette option.

## À retenir

- Le mode watch relance une tâche à chaque modification d'un fichier surveillé.
- Un mode watch tourne en continu jusqu'à son arrêt, souvent avec Ctrl+C.
