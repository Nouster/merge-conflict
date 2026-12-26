---
mot: "ACTION"
titre: "GitHub Action"
niveau: 1
voir_aussi: ["WORKFLOW", "STEP"]
docs:
  - titre: "Documentation GitHub – GitHub Action"
    url: https://docs.github.com/en/actions/get-started/understand-github-actions
defis:
  - affirmation: "Une action est un tableau de tickets."
    reponse: faux
    explication: "C'est une brique d'automatisation."
    phrase: "Utiliser une action inconnue sans lire ce qu'elle fait."
  - affirmation: "`actions/checkout` récupère le code du dépôt."
    reponse: vrai
    explication: "Une action s'appelle avec `uses:`."
    phrase: "Une action s'appelle avec `uses:`."
---

## Définition

Une **action** est une **brique réutilisable** d'un workflow, appelée avec `uses:`.

## Analogie

Un appareil tout prêt que l'on branche dans sa chaîne de montage.

## En pratique

```bash
echo "- uses: actions/checkout@v4"
```

## Pièges courants

- Utiliser une action inconnue sans lire ce qu'elle fait.
- Oublier de fixer sa version.

## À retenir

- Une action s'appelle avec `uses:`.
- On fixe la version d'une action.
