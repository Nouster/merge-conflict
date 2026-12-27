---
mot: FAILURE
titre: "Condition failure"
niveau: 3
voir_aussi: [PUSH, SHELL, TASK]
docs:
  - titre: "GitHub Docs – Condition failure"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/expressions
defis:
  - affirmation: "`failure()` permet de notifier après un échec."
    reponse: vrai
    explication: "**failure()** est vrai si une étape précédente a échoué."
    phrase: "Vraie après un échec."
  - affirmation: "`failure()` répare l'étape en échec."
    reponse: faux
    explication: "Sans elle, l'étape de secours est sautée."
    phrase: "Elle ne répare rien : elle permet de réagir."
---

## Définition

**failure()** est vrai si une étape précédente a échoué.

## Analogie

Le voyant qui déclenche l'appel.

## En pratique

```yaml
- run: ./notify.sh
  if: failure()   # seulement en cas d'échec
```

## Pièges courants

- Elle ne répare rien : elle permet de réagir.
- Sans elle, l'étape de secours est sautée.

## À retenir

- Vraie après un échec.
- Pour notifier.
