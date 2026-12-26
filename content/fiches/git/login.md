---
mot: "LOGIN"
titre: "Connexion"
niveau: 1
voir_aussi: ["LOGOUT", "TOKEN"]
docs:
  - titre: "Documentation GitHub – Connexion"
    url: https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git
defis:
  - affirmation: "Git seul exige un compte."
    reponse: faux
    explication: "Git fonctionne sans compte."
    phrase: "Partager sa session."
  - affirmation: "`gh auth status` dit qui est connecté."
    reponse: vrai
    explication: "`gh auth login` connecte la CLI."
    phrase: "`gh auth login` connecte la CLI."
---

## Définition

Se **connecter** (*login*) identifie ton compte : `gh auth login` enregistre un accès pour le terminal.

## Analogie

Montrer sa carte à l'entrée.

## En pratique

```bash
gh auth login
gh auth status
```

## Pièges courants

- Partager sa session.
- Coller un jeton dans un script.

## À retenir

- `gh auth login` connecte la CLI.
- Le jeton est enregistré localement.
