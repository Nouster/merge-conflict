---
mot: AUTEUR
titre: Auteur
niveau: 1
voir_aussi: [COMMIT, CONFIG, LOG, MESSAGE]
docs:
  - titre: Documentation Git – git config
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "Git retrouve automatiquement ton nom sans réglage."
    reponse: faux
    explication: "Il faut le renseigner avec `git config`, sinon les commits n'ont pas le bon nom."
    phrase: "Oublier de régler l'e-mail : les commits ne sont pas rattachés à ton compte sur GitHub."
  - affirmation: "Chaque commit garde le nom et l'e-mail de son auteur."
    reponse: vrai
    explication: "`git log` les affiche."
    phrase: "Nom et e-mail enregistrés avec chaque commit."
---

## Définition

L'**auteur** est la personne qui a écrit le changement : son **nom** et son **e-mail** sont enregistrés avec chaque commit. On les règle une fois avec `git config`.

## Analogie

La signature au bas d'une lettre.

## En pratique

```bash
git config --global user.name "Ada Lovelace"
git config --global user.email "ada@exemple.fr"
git log -1                # Author: Ada Lovelace <ada@exemple.fr>
```

## Pièges courants

- Oublier de régler l'e-mail : les commits ne sont pas rattachés à ton compte sur GitHub.
- Utiliser l'e-mail d'un autre compte : l'historique est signé au mauvais nom.

## À retenir

- Nom et e-mail enregistrés avec chaque commit.
- À régler une fois par machine.
