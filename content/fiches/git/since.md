---
mot: "SINCE"
titre: "Option --since"
niveau: 2
voir_aussi: [RANGE, FORMAT]
docs:
  - titre: "Documentation Git – Option --since"
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "`--since` supprime les vieux commits."
    reponse: faux
    explication: "Il filtre seulement l'affichage."
    phrase: "Compter sur les dates d'auteur après un rebase."
  - affirmation: "Des dates relatives sont acceptées."
    reponse: vrai
    explication: "Elle filtre par date."
    phrase: "Elle filtre par date."
---

## Définition

**`--since`** ne garde que les commits **plus récents** qu'une date.

## Analogie

Feuilleter son journal à partir d'un marque-page.

## En pratique

```bash
git log --since="1 week ago" --oneline
```

## Pièges courants

- Compter sur les dates d'auteur après un rebase.
- Oublier les guillemets autour d'une date avec des espaces.

## À retenir

- Elle filtre par date.
- `--until` borne l'autre côté.
