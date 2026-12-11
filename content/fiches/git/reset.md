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
pas_a_pas:
  commits:
    - { id: a1, msg: init }
    - { id: b2, msg: panier }
    - { id: c3, msg: paiement, type: bug }
    - { id: d4, msg: Revert c3, type: inverse }
  modes:
    - nom: reset --hard
      etapes:
        - legende: "c3 a cassé le paiement, mais il n'est pas encore poussé : origin/main est resté sur b2."
          caches: [d4]
          refs: [main@c3, origin/main@b2]
        - legende: "git reset --hard b2 : main recule sur b2, et c3 disparaît de ta branche avec ses changements."
          caches: [d4]
          fantomes: [c3]
          refs: [main@b2, origin/main@b2]
        - legende: "Rien n'était partagé : personne n'est gêné. Le reflog garde c3 quelque temps, au cas où."
          caches: [d4]
          fantomes: [c3]
          refs: [main@b2, origin/main@b2, reflog@c3]
    - nom: revert
      etapes:
        - legende: "c3 a cassé le paiement, mais il n'est pas encore poussé : origin/main est resté sur b2."
          caches: [d4]
          refs: [main@c3, origin/main@b2]
        - legende: "git revert c3 marche aussi : d4 annule c3, mais l'historique garde les deux."
          refs: [origin/main@b2, main@d4]
        - legende: "git push : les autres reçoivent c3 et son annulation. Pour un commit jamais poussé, reset est plus net."
          refs: [main@d4, origin/main@d4]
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
