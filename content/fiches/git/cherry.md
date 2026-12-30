---
mot: "CHERRY"
titre: "cherry et cherry-pick"
niveau: 1
voir_aussi: [CHERRYPICK, COMMIT]
docs:
  - titre: "Documentation Git – git cherry"
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "`cherry-pick` déplace toute la branche."
    reponse: faux
    explication: "Il copie un seul commit."
    phrase: "Copier un commit là où une fusion serait plus simple."
  - affirmation: "La forme `git cherry-pick` accepte plusieurs commits."
    reponse: vrai
    explication: "`cherry-pick` copie un commit choisi."
    phrase: "`cherry-pick` copie un commit choisi."
---

## Définition

**`git cherry-pick`** copie un commit précis sur la branche courante. À ne pas confondre avec `git cherry`, qui compare les commits avec l'amont.

## Analogie

Cueillir une seule cerise plutôt que tout le panier.

## En pratique

```bash
git cherry -v main
git cherry-pick a1b2c3
```

## Pièges courants

- Copier un commit là où une fusion serait plus simple.
- Confondre `cherry` et `cherry-pick`.

## À retenir

- `cherry-pick` copie un commit choisi.
- La copie a un nouvel identifiant.
