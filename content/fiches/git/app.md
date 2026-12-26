---
mot: "APP"
titre: "GitHub App"
niveau: 1
voir_aussi: ["API", "TOKEN"]
docs:
  - titre: "Documentation GitHub – GitHub App"
    url: https://docs.github.com/en/get-started/learning-about-github/github-glossary
defis:
  - affirmation: "Une app a toujours tous les droits."
    reponse: faux
    explication: "Ses droits sont choisis."
    phrase: "Accorder plus de permissions que nécessaire."
  - affirmation: "On peut retirer une app à tout moment."
    reponse: vrai
    explication: "Une app demande des droits précis."
    phrase: "Une app demande des droits précis."
---

## Définition

Une **GitHub App** est un programme **installé sur un compte** pour automatiser des tâches.

## Analogie

Un assistant à qui l'on confie des clés précises.

## En pratique

```bash
gh api installation/repositories
```

## Pièges courants

- Accorder plus de permissions que nécessaire.
- Oublier de désinstaller une application abandonnée.

## À retenir

- Une app demande des droits précis.
- On l'installe par dépôt ou organisation.
