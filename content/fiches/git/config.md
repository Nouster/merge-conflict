---
mot: CONFIG
titre: Configuration
niveau: 1
voir_aussi: [AUTEUR, ALIAS, DEPOT, VERSION]
docs:
  - titre: Documentation Git – git config
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "La configuration de Git est la même pour tous les projets."
    reponse: faux
    explication: "Elle a trois niveaux : système, utilisateur et dépôt."
    phrase: "Oublier `--global` : le réglage ne vaut que pour le dépôt courant."
  - affirmation: "Le niveau du dépôt l'emporte sur celui de l'utilisateur."
    reponse: vrai
    explication: "Le plus proche est prioritaire."
    phrase: "Le niveau le plus proche l'emporte."
---

## Définition

`git config` règle le **comportement de Git** : nom, e-mail, éditeur, raccourcis. Trois niveaux : **système**, **utilisateur** (`--global`) et **dépôt** (`--local`).

## Analogie

Les réglages d'un téléphone : certains valent pour tout l'appareil, d'autres pour une seule application.

## En pratique

```bash
git config --global user.name "Ada Lovelace"
git config --global core.editor "nano"
git config --list          # tous les réglages en vigueur
```

## Pièges courants

- Oublier `--global` : le réglage ne vaut que pour le dépôt courant.
- Se tromper d'e-mail : les commits ne sont pas rattachés au bon compte.

## À retenir

- `--global`, `--local`.
- Le niveau le plus proche l'emporte.
