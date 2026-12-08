---
mot: BISECT
titre: git bisect
niveau: 3
voir_aussi: [LOG, REVERT, BLAME]
docs:
  - titre: Documentation Git – git bisect
    url: https://git-scm.com/docs/git-bisect
defis:
  - affirmation: "Après une recherche avec bisect, Git revient tout seul sur la branche de départ."
    reponse: faux
    explication: "Il faut `git bisect reset`, sinon on reste en detached HEAD."
    phrase: "Oublier `git bisect reset` : on reste en detached HEAD."
  - affirmation: "Sur un commit qui ne compile pas, on peut le passer avec `git bisect skip`."
    reponse: vrai
    explication: "Bisect testera un voisin."
    phrase: "Tester sur un commit qui ne compile pas : utiliser `git bisect skip`."
---

## Définition

**`git bisect`** trouve le commit qui a introduit un bug par **recherche dichotomique** : on indique un commit « bon » et un « mauvais », Git se place au milieu, on teste, on répond `good` ou `bad`, et il coupe l'intervalle en deux. Avec `git bisect run`, un script de test fait tout automatiquement.

## Analogie

Chercher une page dans un dictionnaire : on ouvre au milieu, on voit si le mot est avant ou après, et on recommence avec la moitié restante.

## En pratique

```bash
git bisect start
git bisect bad                    # la version actuelle a le bug
git bisect good v1.0.0            # cette version n'avait pas le bug
# Git se place au milieu : tester, puis
git bisect good                   # ou : git bisect bad
git bisect run mvn -q test        # ou laisser les tests décider
git bisect reset                  # revenir où on était
```

## Pièges courants

- Oublier `git bisect reset` : on reste en detached HEAD.
- Tester sur un commit qui ne compile pas : utiliser `git bisect skip`.
- Avoir des commits énormes : on trouve le commit, mais pas la ligne.

## À retenir

- Recherche dichotomique du commit fautif.
- `good` / `bad`, ou `bisect run` avec un test.
- Des petits commits rendent le résultat précis.
