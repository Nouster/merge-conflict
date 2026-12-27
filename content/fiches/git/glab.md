---
mot: "GLAB"
titre: "CLI glab"
niveau: 3
voir_aussi: [DEVICE, BOARD]
docs:
  - titre: "Documentation GitLab – CLI glab"
    url: https://docs.gitlab.com/cli/
defis:
  - affirmation: "`glab` remplace `git`."
    reponse: faux
    explication: "Elle le complète."
    phrase: "Confondre les commandes de `gh` et `glab`."
  - affirmation: "`glab mr checkout` récupère une demande."
    reponse: vrai
    explication: "Elle gère demandes et tickets."
    phrase: "Elle gère demandes et tickets."
---

## Définition

**`glab`** est la **ligne de commande de GitLab**.

## Analogie

Le pendant de `gh` chez le voisin.

## En pratique

```bash
glab auth login
glab mr create --fill
```

## Pièges courants

- Confondre les commandes de `gh` et `glab`.
- Mettre un jeton dans un script.

## À retenir

- Elle gère demandes et tickets.
- Elle affiche les pipelines.
