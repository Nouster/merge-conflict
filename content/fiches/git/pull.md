---
mot: PULL
titre: Pull
niveau: 1
voir_aussi: [FETCH, PUSH, MERGE, REBASE]
docs:
  - titre: Documentation Git – git pull
    url: https://git-scm.com/docs/git-pull
defis:
  - affirmation: "`git pull` ne peut pas créer de conflit."
    reponse: faux
    explication: "Il fait un merge (ou un rebase), qui peut en créer."
    phrase: "Ne pas savoir que `pull` peut créer des conflits."
  - affirmation: "`git pull --rebase` garde un historique linéaire."
    reponse: vrai
    explication: "Pas de commit de fusion."
    phrase: "`--rebase` pour un historique linéaire."
---

## Définition

**`git pull`** récupère les commits du dépôt distant et les **intègre** à la branche courante. C'est un raccourci pour `git fetch` suivi de `git merge` (ou de `git rebase` avec `--rebase`). Il peut produire des conflits à résoudre.

## Analogie

Relever sa boîte aux lettres et ranger aussitôt le courrier dans ses dossiers : deux gestes en un.

## En pratique

```bash
git pull                     # fetch + merge de la branche suivie
git pull --rebase            # fetch + rebase : historique linéaire
git config --global pull.rebase true   # rebase par défaut
```

## Pièges courants

- Faire `git pull` avec des modifications non commitées qui touchent les mêmes fichiers.
- Accumuler des commits de fusion inutiles (« Merge branch 'main' of… »).
- Ne pas savoir que `pull` peut créer des conflits.

## À retenir

- `pull` = `fetch` + `merge` (ou `rebase`).
- Commiter ou mettre de côté avant.
- `--rebase` pour un historique linéaire.
