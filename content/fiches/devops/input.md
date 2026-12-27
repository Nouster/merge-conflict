---
mot: INPUT
titre: "Entrée d'action"
niveau: 1
voir_aussi: [SCRIPT, TASK, BASH]
docs:
  - titre: "GitHub Docs – Entrée d'action"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax
defis:
  - affirmation: "Une entrée se passe à une action avec `with`."
    reponse: vrai
    explication: "On la fournit avec `with:`."
    phrase: "Paramètre d'une action."
  - affirmation: "Une entrée mal nommée arrête toujours le run."
    reponse: faux
    explication: "Toutes les entrées arrivent comme du texte dans le shell."
    phrase: "Une entrée mal nommée est ignorée avec un simple avertissement."
---

## Définition

Une **entrée** est un paramètre passé à une action ou un workflow. On la fournit avec `with:`.

## Analogie

Les options choisies en commandant un café.

## En pratique

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: 22   # entrée
```

## Pièges courants

- Une entrée mal nommée est ignorée avec un simple avertissement.
- Toutes les entrées arrivent comme du texte dans le shell.

## À retenir

- Paramètre d'une action.
- Passé avec `with`.
