---
mot: "EDITEUR"
titre: "Éditeur de texte"
niveau: 1
voir_aussi: ["COMMIT", "MESSAGE"]
docs:
  - titre: "Documentation Git – Éditeur de texte"
    url: https://git-scm.com/docs/git-var
defis:
  - affirmation: "`git commit` sans `-m` crée un commit sans message."
    reponse: faux
    explication: "Git ouvre un éditeur."
    phrase: "Rester bloqué dans Vim sans savoir quitter."
  - affirmation: "On peut choisir son éditeur dans la configuration."
    reponse: vrai
    explication: "`core.editor` choisit l'éditeur."
    phrase: "`core.editor` choisit l'éditeur."
---

## Définition

L'**éditeur** est le programme que Git **ouvre pour écrire un message** de commit quand on ne le donne pas avec `-m`.

## Analogie

Le carnet que Git te tend quand tu n'as pas dit à voix haute ce que tu as fait.

## En pratique

```bash
git config --global core.editor "nano"
git commit
```

## Pièges courants

- Rester bloqué dans Vim sans savoir quitter.
- Fermer l'éditeur sans enregistrer : le commit est annulé.

## À retenir

- `core.editor` choisit l'éditeur.
- Un message vide annule le commit.
