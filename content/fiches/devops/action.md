---
mot: ACTION
titre: "Action"
niveau: 1
voir_aussi: [CRON, MACOS, SETUP]
docs:
  - titre: "GitHub Docs – Action"
    url: https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows
defis:
  - affirmation: "Une étape réutilise une action grâce à la clé `uses`."
    reponse: vrai
    explication: "Elle évite de réécrire les mêmes commandes dans chaque dépôt."
    phrase: "S'appelle avec `uses:`."
  - affirmation: "Une action d'un tiers ne peut accéder ni au code ni aux secrets."
    reponse: faux
    explication: "Une version non figée peut changer sans prévenir."
    phrase: "Une action tierce n'est pas neutre : elle lit votre code et vos secrets exposés."
---

## Définition

Une **action** est une brique réutilisable d'un workflow. Elle évite de réécrire les mêmes commandes dans chaque dépôt.

## Analogie

Un appareil de cuisine : on le branche et il fait sa tâche.

## En pratique

```yaml
- uses: actions/checkout@v4   # récupère le code
```

## Pièges courants

- Une action tierce n'est pas neutre : elle lit votre code et vos secrets exposés.
- Une version non figée peut changer sans prévenir.

## À retenir

- S'appelle avec `uses:`.
- Se fige sur une version ou un SHA.
