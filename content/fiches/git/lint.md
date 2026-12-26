---
mot: "LINT"
titre: "Lint"
niveau: 1
voir_aussi: ["TEST", "PIPELINE"]
docs:
  - titre: "Documentation GitHub – Lint"
    url: https://docs.github.com/en/actions/get-started/understand-github-actions
defis:
  - affirmation: "Le lint exécute l'application."
    reponse: faux
    explication: "Il analyse le code."
    phrase: "Désactiver les règles pour faire passer la CI."
  - affirmation: "On le lance souvent avant de pousser."
    reponse: vrai
    explication: "Le lint lit le code sans l'exécuter."
    phrase: "Le lint lit le code sans l'exécuter."
---

## Définition

Le **lint** **vérifie le style et les erreurs évidentes** du code sans l'exécuter.

## Analogie

Un correcteur d'orthographe pour le code.

## En pratique

```bash
npm run lint
git config --global core.autocrlf input
```

## Pièges courants

- Désactiver les règles pour faire passer la CI.
- Confondre lint et tests.

## À retenir

- Le lint lit le code sans l'exécuter.
- Il complète les tests.
