---
mot: QUEUE
titre: "File d'attente"
niveau: 2
voir_aussi: [LINT, PUSH, STATUS]
docs:
  - titre: "GitHub Docs – File d'attente"
    url: https://docs.github.com/en/actions/concepts/runners/github-hosted-runners
defis:
  - affirmation: "Un job en file d'attente n'a pas encore démarré."
    reponse: vrai
    explication: "Sa longueur montre le manque de capacité."
    phrase: "Attente d'un runner."
  - affirmation: "Un job en attente a échoué."
    reponse: faux
    explication: "Des jobs trop longs bloquent tout le monde."
    phrase: "Un job en attente n'est pas en échec : il n'a pas encore démarré."
---

## Définition

Une **file** garde les jobs jusqu'à ce qu'un runner se libère. Sa longueur montre le manque de capacité.

## Analogie

La queue à la caisse.

## En pratique

```text
Status: queued (waiting for a runner)
```

## Pièges courants

- Un job en attente n'est pas en échec : il n'a pas encore démarré.
- Des jobs trop longs bloquent tout le monde.

## À retenir

- Attente d'un runner.
- La réduire accélère le retour.
