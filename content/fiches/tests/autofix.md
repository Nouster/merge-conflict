---
mot: AUTOFIX
titre: Correction automatique
niveau: 2
voir_aussi: [LINT, LINTER, FORMAT]
docs:
  - titre: "ESLint – Command Line"
    url: https://eslint.org/docs/latest/use/command-line-interface
defis:
  - affirmation: "Il faut relire les corrections automatiques avant de commiter."
    reponse: vrai
    explication: "L'outil modifie le code."
    phrase: "On relit la différence avant de commiter."
  - affirmation: "Toute règle d'un linter sait se corriger seule."
    reponse: faux
    explication: "Certaines demandent un humain."
    phrase: "Seules certaines règles savent se corriger seules."
---

## Définition

L'**autofix** est la correction qu'un outil d'analyse **applique lui-même** au code. Il ne concerne que les règles dont la réécriture est mécanique ; les autres restent à corriger à la main.

## Analogie

Le correcteur qui remet une majuscule oubliée, mais ne réécrit pas le paragraphe.

## En pratique

```bash
# signale les problèmes
npx eslint src/
# réécrit ce qui peut l'être sans risque
npx eslint src/ --fix
# relire la différence avant de valider
git diff
```

## Pièges courants

- Valider les corrections sans les relire.
- Croire que le rapport sera vide après coup : des règles restent manuelles.

## À retenir

- Seules certaines règles savent se corriger seules.
- On relit la différence avant de commiter.
