---
mot: "VIEW"
titre: "Sous-commande view"
niveau: 3
voir_aussi: [GLAB, DEVICE]
docs:
  - titre: "Documentation GitHub – Sous-commande view"
    url: https://cli.github.com/manual/gh_pr_view
defis:
  - affirmation: "`gh pr view` fusionne la demande."
    reponse: faux
    explication: "Elle l'affiche."
    phrase: "Lire la sortie texte dans un script."
  - affirmation: "`--json` choisit les champs."
    reponse: vrai
    explication: "Elle ne modifie rien."
    phrase: "Elle ne modifie rien."
---

## Définition

**`view`** **affiche un élément** : demande, ticket, dépôt.

## Analogie

Ouvrir un dossier pour le consulter.

## En pratique

```bash
gh pr view 12 --json title,state
gh repo view --web
```

## Pièges courants

- Lire la sortie texte dans un script.
- Oublier `--comments`.

## À retenir

- Elle ne modifie rien.
- `--web` ouvre le navigateur.
