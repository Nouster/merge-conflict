---
mot: OPTION
titre: "Option"
niveau: 1
voir_aussi: [FLAG, CLI, ARG]
docs:
  - titre: "Jest – CLI Options"
    url: https://jestjs.io/docs/cli
defis:
  - affirmation: "Sans option, la valeur par défaut s'applique."
    reponse: vrai
    explication: "C'est le principe d'un réglage facultatif."
    phrase: "Sans elle, c'est la valeur par défaut qui s'applique."
  - affirmation: "Une option est toujours obligatoire."
    reponse: faux
    explication: "Elle est facultative."
    phrase: "Une option est facultative."
---

## Définition

Une **option** est un **réglage facultatif** qui modifie ce que fait une commande ou une méthode. Sans elle, c'est la valeur par défaut qui s'applique.

## Analogie

Le supplément d'une pizza : facultatif, mais il change le résultat.

## En pratique

```bash
# option --coverage : mesure la couverture
npx jest --coverage

# option --watch : relance à chaque changement
npx jest --watch
```

## Pièges courants

- Copier une commande sans savoir ce que font ses options.
- Passer une option à npm au lieu du script : il manque `--`.

## À retenir

- Une option est facultative.
- Avec npm : `npm test -- --watch`.
