---
mot: FIXUP
titre: Fixup
niveau: 3
voir_aussi: [SQUASH, AMEND, REBASE]
docs:
  - titre: Documentation Git – git commit
    url: https://git-scm.com/docs/git-commit
---

## Définition

Un commit **fixup** corrige un commit plus ancien. Créé avec `git commit --fixup <commit>`, il se range et **se fond** dans sa cible au prochain `rebase -i --autosquash`, en gardant le message de la cible.

## Analogie

Un erratum agrafé au bon chapitre avant l'impression : le lecteur final ne voit qu'un livre juste.

## En pratique

```bash
git commit --fixup a1b2c3          # « fixup! feat: panier »
git rebase -i --autosquash a1b2c3~1
# pick a1b2c3 feat: panier
# fixup d4e5f6 fixup! feat: panier  ← rangé tout seul
```

## Pièges courants

- Le faire sur des commits déjà poussés et partagés : le rebase réécrit leur historique.
- Le confondre avec `squash`, qui garde les deux messages à fusionner.

## À retenir

- Corriger un commit ancien sans nouveau message.
- `--autosquash` le range tout seul.
- Avant de partager, pas après.
