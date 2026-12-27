---
mot: "WHITESPACE"
titre: "Espaces blancs"
niveau: 2
voir_aussi: [CRLF, STAT]
docs:
  - titre: "Documentation Git – Espaces blancs"
    url: https://git-scm.com/docs/git-diff
defis:
  - affirmation: "Git ignore toujours les espaces dans un diff."
    reponse: faux
    explication: "Il faut le demander avec une option."
    phrase: "Noyer une vraie correction dans des changements d'espaces."
  - affirmation: "Une tabulation changée apparaît dans un diff."
    reponse: vrai
    explication: "`git diff -w` ignore les espaces."
    phrase: "`git diff -w` ignore les espaces."
---

## Définition

Les **espaces blancs** sont les espaces, tabulations et fins de ligne, invisibles mais comptés par Git.

## Analogie

La ponctuation silencieuse d'une partition.

## En pratique

```bash
git diff --check
git diff -w
```

## Pièges courants

- Noyer une vraie correction dans des changements d'espaces.
- Ignorer les espaces dans un fichier où ils ont un sens, comme en Python.

## À retenir

- `git diff -w` ignore les espaces.
- `--check` signale les espaces en trop.
