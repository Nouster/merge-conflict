---
mot: CHECKOUT
titre: Checkout
niveau: 2
voir_aussi: [BRANCHE, HEAD, STASH]
docs:
  - titre: Documentation Git – git checkout
    url: https://git-scm.com/docs/git-checkout
  - titre: Documentation Git – git switch
    url: https://git-scm.com/docs/git-switch
  - titre: Documentation Git – git restore
    url: https://git-scm.com/docs/git-restore
defis:
  - affirmation: "`git checkout -- fichier` efface les modifications du fichier sans confirmation."
    reponse: vrai
    explication: "Elles sont perdues."
    phrase: "`git checkout -- fichier` efface les modifications sans confirmation."
  - affirmation: "`checkout` ne fonctionne plus depuis l'arrivée de `switch` et `restore`."
    reponse: faux
    explication: "Il reste valable, mais fait trop de choses."
    phrase: "`checkout` reste valable mais fait trop de choses."
---

## Définition

**`git checkout`** a longtemps servi à tout : changer de branche, créer une branche, restaurer un fichier, se placer sur un commit. Depuis Git 2.23, deux commandes plus claires la remplacent : **`git switch`** pour les branches et **`git restore`** pour les fichiers. `checkout` existe toujours.

## Analogie

Un couteau suisse : pratique, mais on finit par utiliser la mauvaise lame. Un tournevis et des ciseaux séparés évitent les accidents.

## En pratique

```bash
git checkout feat/panier       # ancienne forme
git switch feat/panier         # forme moderne

git checkout -- README.md      # ancienne forme : annuler les modifications
git restore README.md          # forme moderne

git switch -c feat/nouvelle    # créer et changer (ancien : checkout -b)
```

## Pièges courants

- `git checkout -- fichier` efface les modifications sans confirmation.
- Changer de branche avec des modifications en cours qui entrent en conflit.
- Se retrouver en detached HEAD sans le vouloir après `checkout <commit>`.

## À retenir

- `switch` pour les branches, `restore` pour les fichiers.
- `checkout` reste valable mais fait trop de choses.
- Attention : restaurer un fichier efface ses modifications.
