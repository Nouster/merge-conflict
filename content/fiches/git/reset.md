---
mot: RESET
titre: git reset
niveau: 3
voir_aussi: [REVERT, REFLOG, HEAD, AMEND]
docs:
  - titre: Documentation Git – git reset
    url: https://git-scm.com/docs/git-reset
defis:
  - affirmation: "`git reset --hard` perd pour de bon les modifications non commitées."
    reponse: vrai
    explication: "Aucun reflog ne les garde."
    phrase: "`--hard` avec des modifications non commitées : elles sont perdues pour de bon."
  - affirmation: "Pour annuler un commit déjà poussé, `reset` est le bon outil."
    reponse: faux
    explication: "On préfère `git revert`."
    phrase: "Reset sur des commits déjà poussés : préférer `git revert`."
---

## Définition

**`git reset`** déplace la branche courante vers un autre commit. Trois modes : **`--soft`** garde les modifications dans l'index, **`--mixed`** (par défaut) les garde dans les fichiers sans les indexer, **`--hard`** les **supprime**. Il réécrit l'historique : à réserver aux commits non partagés.

## Analogie

Revenir à une sauvegarde de jeu vidéo : selon l'option, on garde son inventaire actuel (soft) ou on perd tout ce qui a été fait depuis (hard).

## En pratique

```bash
git reset --soft HEAD~1      # annuler le dernier commit, garder les changements indexés
git reset HEAD~1             # idem, changements non indexés (mode mixed)
git reset --hard HEAD~1      # tout supprimer (récupérable via reflog)
git reset src/Panier.java    # désindexer un fichier
```

## Pièges courants

- `--hard` avec des modifications non commitées : elles sont perdues pour de bon.
- Reset sur des commits déjà poussés : préférer `git revert`.
- Confondre `reset` (déplace la branche) et `restore` (fichiers).

## À retenir

- Déplace la branche courante.
- `--soft`, `--mixed`, `--hard`.
- Pour annuler un commit partagé : `revert`.
