---
mot: "CLI"
titre: "Interface en ligne de commande"
niveau: 1
voir_aussi: ["TERMINAL", "BASH"]
docs:
  - titre: "Documentation GitHub – Interface en ligne de commande"
    url: https://docs.github.com/en/github-cli/github-cli/about-github-cli
defis:
  - affirmation: "`gh` remplace la commande `git`."
    reponse: faux
    explication: "`gh` pilote GitHub, pas les versions locales."
    phrase: "Confondre `gh` avec `git` : `gh` pilote GitHub, `git` gère les versions."
  - affirmation: "On peut automatiser une CLI dans des scripts."
    reponse: vrai
    explication: "Une CLI se pilote au clavier, par des commandes."
    phrase: "Une CLI se pilote au clavier, par des commandes."
---

## Définition

Une **CLI** est un outil **piloté par des commandes tapées**. GitHub fournit `gh`, GitLab fournit `glab`, en plus de `git`.

## Analogie

Commander au comptoir avec des mots précis au lieu de montrer des images sur un écran.

## En pratique

```bash
git status
gh pr list
glab mr list
```

## Pièges courants

- Confondre `gh` avec `git` : `gh` pilote GitHub, `git` gère les versions.
- Coller une commande trouvée en ligne sans la comprendre.

## À retenir

- Une CLI se pilote au clavier, par des commandes.
- `gh` et `glab` complètent `git`.
