---
mot: WATCH
titre: "Mode watch"
niveau: 3
voir_aussi: [TEST, CHECK, RUN, FEEDBACK]
docs:
  - titre: "Jest – CLI Options"
    url: https://jestjs.io/docs/cli
defis:
  - affirmation: "En CI, on lance une exécution unique des tests."
    reponse: vrai
    explication: "Un mode watch ne rend pas la main."
    phrase: "En CI, lancer une exécution unique."
  - affirmation: "`--watch` relance toute la suite à chaque changement."
    reponse: faux
    explication: "Il cible les fichiers modifiés."
    phrase: "Croire que `--watch` relance toute la suite à chaque fois."
---

## Définition

Le mode watch **surveille les fichiers et relance les tests à chaque modification**. Il raccourcit la boucle entre écrire du code et voir le résultat.

## Analogie

Un détecteur de mouvement : la lumière s'allume dès que quelque chose bouge.

## En pratique

```bash
# tests liés aux fichiers modifiés depuis le dernier commit
npx jest --watch

# tous les tests, à chaque changement
npx jest --watchAll
```

## Pièges courants

- Utiliser le mode watch en CI, où la commande ne se termine jamais.
- Croire que `--watch` relance toute la suite à chaque fois.

## À retenir

- Retour immédiat en local.
- En CI, lancer une exécution unique.
