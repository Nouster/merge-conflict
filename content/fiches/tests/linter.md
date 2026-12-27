---
mot: LINTER
titre: "Linter"
niveau: 1
voir_aussi: [LINT, FORMAT, WARNING]
docs:
  - titre: "ESLint – Démarrage"
    url: https://eslint.org/docs/latest/use/getting-started
defis:
  - affirmation: "Il complète les tests sans les remplacer."
    reponse: vrai
    explication: "Seuls les tests vérifient le comportement."
    phrase: "Il complète les tests sans les remplacer."
  - affirmation: "Un code sans avertissement du linter est forcément correct."
    reponse: faux
    explication: "La logique n'est pas testée."
    phrase: "Croire qu'un code sans avertissement est correct : la logique n'est pas testée."
---

## Définition

Un **linter** **analyse le code sans l'exécuter** et signale erreurs probables et maladresses. Il donne un retour avant même de lancer les tests.

## Analogie

Un correcteur orthographique : il souligne les fautes, mais ne juge pas l'histoire.

## En pratique

```bash
# analyser un projet JavaScript
npx eslint .

# corriger ce qui peut l'être automatiquement
npx eslint . --fix
```

## Pièges courants

- Croire qu'un code sans avertissement est correct : la logique n'est pas testée.
- Désactiver une règle partout pour faire taire un seul avertissement.

## À retenir

- Un linter lit le code, il ne l'exécute pas.
- Il complète les tests sans les remplacer.
