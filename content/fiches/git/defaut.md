---
mot: "DEFAUT"
titre: "Branche par défaut"
niveau: 1
voir_aussi: ["MAIN", "MASTER", "CLONE"]
docs:
  - titre: "Documentation GitHub – Branche par défaut"
    url: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/changing-the-default-branch
defis:
  - affirmation: "La branche par défaut s'appelle obligatoirement `main`."
    reponse: faux
    explication: "Son nom est libre."
    phrase: "Croire qu'elle s'appelle forcément `main`."
  - affirmation: "`init.defaultBranch` fixe le nom pour les nouveaux dépôts."
    reponse: vrai
    explication: "La branche par défaut se règle chez l'hébergeur."
    phrase: "La branche par défaut se règle chez l'hébergeur."
---

## Définition

La **branche par défaut** est celle que l'hébergeur affiche en premier, qu'un clone extrait et que visent les nouvelles demandes de fusion.

## Analogie

La page d'accueil d'un site : on y arrive sans rien demander.

## En pratique

```bash
git remote show origin
git config --global init.defaultBranch main
```

## Pièges courants

- Croire qu'elle s'appelle forcément `main`.
- La changer sans prévenir l'équipe.

## À retenir

- La branche par défaut se règle chez l'hébergeur.
- Un clone se place dessus.
