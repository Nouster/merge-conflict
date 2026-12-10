---
mot: AUTOSQUASH
titre: autosquash
niveau: 3
voir_aussi: [FIXUP, SQUASH, REBASE, AMEND]
docs:
  - titre: Documentation Git – git rebase
    url: https://git-scm.com/docs/git-rebase
defis:
  - affirmation: "`--autosquash` fusionne les commits sans rebase interactif."
    reponse: faux
    explication: "Il prépare la liste du rebase interactif, que tu valides ensuite."
    phrase: "Oublier `-i` : l'option ne s'applique qu'à un rebase interactif."
  - affirmation: "On peut l'activer par défaut avec `rebase.autoSquash`."
    reponse: vrai
    explication: "Plus besoin de taper l'option à chaque fois."
    phrase: "Range les commits `fixup!` et `squash!`."
---

## Définition

**`--autosquash`** est une option de `git rebase -i` qui **range automatiquement** les commits `fixup!` ou `squash!` **juste sous le commit qu'ils corrigent**, prêts à être absorbés.

## Analogie

Un correcteur qui glisse chaque rature directement sous la page qu'elle concerne.

## En pratique

```bash
git commit --fixup 4f2a9bc            # prépare un commit de correction
git rebase -i --autosquash main       # le range et le marque pour fusion
```

## Pièges courants

- Oublier `-i` : l'option ne s'applique qu'à un rebase interactif.
- Lancer le rebase sur une branche partagée : les hash changent.

## À retenir

- Range les commits `fixup!` et `squash!`.
- `rebase.autoSquash` pour le rendre automatique.
