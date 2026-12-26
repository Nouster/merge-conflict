---
mot: "GLOBAL"
titre: "git config --global"
niveau: 1
voir_aussi: ["CONFIG"]
docs:
  - titre: "Documentation Git – git config --global"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "`--global` s'applique à tous les utilisateurs de la machine."
    reponse: faux
    explication: "Il ne vaut que pour ton compte."
    phrase: "Oublier qu'un réglage local l'emporte sur le global."
  - affirmation: "Le fichier est `~/.gitconfig`."
    reponse: vrai
    explication: "`--global` vaut pour tous tes dépôts."
    phrase: "`--global` vaut pour tous tes dépôts."
---

## Définition

**`--global`** applique un réglage Git à **tous les dépôts de l'utilisateur**. Il est écrit dans `~/.gitconfig`.

## Analogie

Un réglage de ton téléphone, valable pour toutes les applications.

## En pratique

```bash
git config --global user.name "Ada"
git config --global --list
```

## Pièges courants

- Oublier qu'un réglage local l'emporte sur le global.
- Régler en global une adresse propre à un seul projet.

## À retenir

- `--global` vaut pour tous tes dépôts.
- Le réglage du dépôt est prioritaire.
