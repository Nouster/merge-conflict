---
mot: "AUTH"
titre: "gh auth"
niveau: 2
voir_aussi: [PAT, OAUTH]
docs:
  - titre: "Documentation GitHub – gh auth"
    url: https://cli.github.com/manual/gh_auth
defis:
  - affirmation: "`gh auth status` déconnecte le compte."
    reponse: faux
    explication: "Il ne fait qu'afficher l'état."
    phrase: "Partager le jeton affiché par `gh auth token`."
  - affirmation: "`gh auth logout` déconnecte."
    reponse: vrai
    explication: "`gh auth status` dit qui est connecté."
    phrase: "`gh auth status` dit qui est connecté."
---

## Définition

**`gh auth`** regroupe les commandes d'**authentification** de la CLI de GitHub.

## Analogie

Le guichet où l'on présente sa carte avant d'entrer.

## En pratique

```bash
gh auth login
gh auth status
gh auth logout
```

## Pièges courants

- Partager le jeton affiché par `gh auth token`.
- Oublier de se déconnecter d'une machine partagée.

## À retenir

- `gh auth status` dit qui est connecté.
- `gh auth login` ouvre la connexion.
