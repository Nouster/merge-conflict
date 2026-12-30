---
mot: LINT
titre: "Lint"
niveau: 1
voir_aussi: [PASS, SCRIPT, TASK]
docs:
  - titre: "eslint.org – Lint"
    url: https://eslint.org/docs/latest/use/core-concepts/
defis:
  - affirmation: "Le lint analyse le code sans l'exécuter."
    reponse: vrai
    explication: "Il est rapide, donc placé tôt."
    phrase: "Analyse statique."
  - affirmation: "Le lint remplace les tests."
    reponse: faux
    explication: "Des centaines d'avertissements finissent ignorés."
    phrase: "Le lint ne remplace pas les tests : il ne vérifie pas le comportement."
---

## Définition

Le **lint** analyse le code sans l'exécuter pour repérer défauts et style. Il est rapide, donc placé tôt.

## Analogie

Le correcteur orthographique du code.

## En pratique

```bash
npm run lint   # échoue au premier défaut bloquant
```

## Pièges courants

- Le lint ne remplace pas les tests : il ne vérifie pas le comportement.
- Des centaines d'avertissements finissent ignorés.

## À retenir

- Analyse statique.
- Tôt dans la pipeline.
