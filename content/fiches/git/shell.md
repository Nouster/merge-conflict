---
mot: "SHELL"
titre: "Shell"
niveau: 1
voir_aussi: []
docs:
  - titre: "Documentation GitHub – Shell"
    url: https://docs.github.com/en/actions/get-started/understand-github-actions
defis:
  - affirmation: "Le shell est la fenêtre elle-même."
    reponse: faux
    explication: "La fenêtre est le terminal."
    phrase: "Croire qu'un script bash marche dans tout shell."
  - affirmation: "Un workflow choisit son shell."
    reponse: vrai
    explication: "Le shell exécute les commandes."
    phrase: "Le shell exécute les commandes."
---

## Définition

Le **shell** est le programme qui **lit et exécute les commandes** : bash, zsh, PowerShell.

## Analogie

L'interprète entre toi et le système.

## En pratique

```bash
echo "$SHELL"
bash --version
```

## Pièges courants

- Croire qu'un script bash marche dans tout shell.
- Exécuter un script sans le lire.

## À retenir

- Le shell exécute les commandes.
- Il en existe plusieurs.
