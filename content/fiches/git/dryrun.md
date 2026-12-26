---
mot: "DRYRUN"
titre: "Essai à blanc"
niveau: 2
voir_aussi: [PRERELEASE, SKIP]
docs:
  - titre: "Documentation Git – Essai à blanc"
    url: https://git-scm.com/docs/git-clean
defis:
  - affirmation: "Un essai à blanc supprime les fichiers puis les restaure."
    reponse: faux
    explication: "Il ne touche à rien."
    phrase: "Lancer `git clean -f` sans essai préalable."
  - affirmation: "`git push --dry-run` n'envoie rien."
    reponse: vrai
    explication: "`git clean -n` n'efface rien."
    phrase: "`git clean -n` n'efface rien."
---

## Définition

Un **dry run** est un **essai à blanc** : la commande annonce ce qu'elle ferait sans rien changer.

## Analogie

La répétition générale avant la première.

## En pratique

```bash
git clean -n
git push --dry-run
```

## Pièges courants

- Lancer `git clean -f` sans essai préalable.
- Croire que `-n` veut dire « non » partout.

## À retenir

- `git clean -n` n'efface rien.
- `--dry-run` montre sans agir.
