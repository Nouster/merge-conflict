---
mot: "RANGEDIFF"
titre: "git range-diff"
niveau: 3
voir_aussi: [BACKPORT, SERIES]
docs:
  - titre: "Documentation Git – git range-diff"
    url: https://git-scm.com/docs/git-range-diff
defis:
  - affirmation: "`range-diff` compare deux fichiers."
    reponse: faux
    explication: "Il compare deux séries."
    phrase: "Comparer seulement les fichiers finaux après un rebase."
  - affirmation: "`!` signale un commit modifié."
    reponse: vrai
    explication: "Il apparie les commits."
    phrase: "Il apparie les commits."
---

## Définition

**`git range-diff`** **compare deux versions d'une série** de commits.

## Analogie

Comparer deux éditions d'un feuilleton, épisode par épisode.

## En pratique

```bash
git range-diff main v1 v2
```

## Pièges courants

- Comparer seulement les fichiers finaux après un rebase.
- Lire la sortie sans repérer les signes `=` et `!`.

## À retenir

- Il apparie les commits.
- Utile après un rebase.
