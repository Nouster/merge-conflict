---
mot: "SESSION"
titre: "Session"
niveau: 1
voir_aussi: ["LOGIN", "LOGOUT"]
docs:
  - titre: "Documentation GitHub – Session"
    url: https://docs.github.com/en/account-and-profile
defis:
  - affirmation: "Une session dure toujours."
    reponse: faux
    explication: "Elle expire ou se révoque."
    phrase: "Laisser une session ouverte sur un ordinateur public."
  - affirmation: "La liste des sessions est dans les réglages."
    reponse: vrai
    explication: "Une session finit par expirer."
    phrase: "Une session finit par expirer."
---

## Définition

Une **session** est la **période pendant laquelle** un service te reconnaît connecté.

## Analogie

Un bracelet valable pour la journée.

## En pratique

```bash
gh auth status
```

## Pièges courants

- Laisser une session ouverte sur un ordinateur public.
- Ignorer une session inconnue.

## À retenir

- Une session finit par expirer.
- On peut la révoquer à distance.
