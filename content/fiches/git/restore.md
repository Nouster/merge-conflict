---
mot: RESTORE
titre: Restore
niveau: 2
voir_aussi: [CHECKOUT, RESET, STASH]
docs:
  - titre: Documentation Git – git restore
    url: https://git-scm.com/docs/git-restore
defis:
  - affirmation: "`git restore --staged` efface les modifications du fichier."
    reponse: faux
    explication: "Il sort le fichier de l'index sans rien perdre."
    phrase: "`--staged` : sortir de l'index sans rien perdre."
  - affirmation: "`restore` agit sur des fichiers, pas sur l'historique."
    reponse: vrai
    explication: "C'est `reset` qui déplace la branche."
    phrase: "Agit sur des fichiers, pas sur l'historique."
---

## Définition

**`git restore`** remet un **fichier** dans l'état d'une version connue : celle du dernier commit, ou celle de l'index avec `--staged`. Elle ne change ni de branche ni de commit, contrairement à `switch` ou `reset`.

## Analogie

Gommer une page d'un cahier pour revenir à la version recopiée au propre : le reste du cahier ne bouge pas.

## En pratique

```bash
git restore Panier.java            # jeter les modifications du fichier
git restore --staged Panier.java   # le retirer de l'index, modifications gardées
git restore -s v1.2.0 pom.xml      # reprendre le fichier d'une ancienne version
```

## Pièges courants

- Lancer `git restore fichier` sur un travail non commité : il est perdu, aucun reflog ne le garde.
- La confondre avec `reset` : `reset` déplace la branche, `restore` ne touche qu'à des fichiers.

## À retenir

- Agit sur des fichiers, pas sur l'historique.
- `--staged` : sortir de l'index sans rien perdre.
- Sans option : les modifications non commitées disparaissent.
