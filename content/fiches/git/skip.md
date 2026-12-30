---
mot: "SKIP"
titre: "Sauter"
niveau: 2
voir_aussi: [DETACH, DRYRUN]
docs:
  - titre: "Documentation Git – Sauter"
    url: https://git-scm.com/docs/git-rebase
defis:
  - affirmation: "`git rebase --skip` garde le commit et continue."
    reponse: faux
    explication: "Il l'abandonne."
    phrase: "Sauter un commit sans savoir ce qu'il contenait."
  - affirmation: "Il sert pendant un rebase arrêté."
    reponse: vrai
    explication: "Le commit sauté n'est pas rejoué."
    phrase: "Le commit sauté n'est pas rejoué."
---

## Définition

**`--skip`** **laisse tomber** le commit en cours et passe au suivant.

## Analogie

Sauter une piste de la liste de lecture.

## En pratique

```bash
git rebase --skip
git commit -m "docs: typo [skip ci]"
```

## Pièges courants

- Sauter un commit sans savoir ce qu'il contenait.
- Le confondre avec `--continue`.

## À retenir

- Le commit sauté n'est pas rejoué.
- `[skip ci]` évite une exécution.
