---
mot: "LINTER"
titre: "Linter"
niveau: 2
voir_aussi: [HUSKY, CHECKS]
docs:
  - titre: "Documentation référence – Linter"
    url: https://eslint.org/docs/latest/use/getting-started
defis:
  - affirmation: "Un linter exécute les tests."
    reponse: faux
    explication: "Il analyse le code."
    phrase: "Désactiver une règle au lieu de comprendre."
  - affirmation: "`--fix` corrige une partie des alertes."
    reponse: vrai
    explication: "Il lit le code sans l'exécuter."
    phrase: "Il lit le code sans l'exécuter."
---

## Définition

Un **linter** analyse le code et signale **erreurs probables** et écarts de style.

## Analogie

Le correcteur d'orthographe du code.

## En pratique

```bash
npx eslint .
npx eslint . --fix
```

## Pièges courants

- Désactiver une règle au lieu de comprendre.
- Le lancer seulement à la main.

## À retenir

- Il lit le code sans l'exécuter.
- La CI peut le rendre obligatoire.
