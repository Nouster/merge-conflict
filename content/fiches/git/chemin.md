---
mot: CHEMIN
titre: Chemin
niveau: 1
voir_aussi: [RACINE, DOTGIT, ADD, DEPOT]
docs:
  - titre: Documentation Git – gitglossary
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "Un chemin dans Git est toujours absolu, depuis le disque."
    reponse: faux
    explication: "Il est relatif à la racine du dépôt : `src/app/index.html`."
    phrase: "Oublier la racine : un chemin qui part d'un sous-dossier ne désigne pas le même fichier."
  - affirmation: "Renommer un fichier change son chemin."
    reponse: vrai
    explication: "Git retrouve ensuite son historique avec `git log --follow`."
    phrase: "`--` sépare les chemins des options."
---

## Définition

Un **chemin** (*path*) est l'**adresse d'un fichier dans le dépôt**, relative à la racine : `src/app/index.html`. C'est ce qu'on donne à `git add` ou `git diff`.

## Analogie

L'adresse d'un livre dans une bibliothèque : rayon, étagère, place.

## En pratique

```bash
git add src/app/index.html          # le chemin depuis la racine
git log --follow src/app/index.html # suit le fichier, même renommé
```

## Pièges courants

- Oublier la racine : un chemin qui part d'un sous-dossier ne désigne pas le même fichier.
- Un nom de fichier avec des espaces : à mettre entre guillemets.

## À retenir

- Relatif à la racine du dépôt.
- `--` sépare les chemins des options.
