---
mot: VERBOSE
titre: "Verbose (mode détaillé)"
niveau: 1
voir_aussi: [CONSOLE, REPORT, LOG]
docs:
  - titre: "Jest – Options de la ligne de commande"
    url: https://jestjs.io/docs/cli
defis:
  - affirmation: "Utile pour comprendre quels tests ont tourné."
    reponse: vrai
    explication: "Chaque nom de test apparaît avec son résultat."
    phrase: "Utile pour comprendre quels tests ont tourné."
  - affirmation: "Le mode verbose peut faire réussir un test qui échouait."
    reponse: faux
    explication: "Il ne change que l'affichage."
    phrase: "Croire qu'il change le résultat des tests : seul l'affichage change."
---

## Définition

Le mode **verbose** demande à un outil d'**afficher plus de détails** pendant son exécution. Avec un lanceur de tests, on voit le nom de chaque test et son résultat.

## Analogie

Un ticket de caisse détaillé : chaque article y figure, pas seulement le total.

## En pratique

```bash
# Jest : une ligne par test
npx jest --verbose

# pytest : même idée avec -v
pytest -v
```

## Pièges courants

- Laisser le mode détaillé partout : le message d'échec se noie dans le bruit.
- Croire qu'il change le résultat des tests : seul l'affichage change.

## À retenir

- Verbose = plus de détails affichés.
- Utile pour comprendre quels tests ont tourné.
