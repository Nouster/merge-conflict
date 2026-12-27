---
mot: "SYMLINK"
titre: "core.symlinks"
niveau: 3
voir_aussi: [LINK, ATTRIBUTES]
docs:
  - titre: "Documentation Git – core.symlinks"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "Git suit le lien et versionne sa cible."
    reponse: faux
    explication: "Il versionne le lien."
    phrase: "Extraire un lien sur un système qui ne les gère pas."
  - affirmation: "Windows demande des droits."
    reponse: vrai
    explication: "`core.symlinks=false` écrit un fichier texte."
    phrase: "`core.symlinks=false` écrit un fichier texte."
---

## Définition

Un **symlink** est un fichier qui **pointe vers un autre chemin**.

## Analogie

La flèche « c'est par là ».

## En pratique

```bash
git config core.symlinks
git ls-files -s
```

## Pièges courants

- Extraire un lien sur un système qui ne les gère pas.
- Faire pointer un lien hors du dépôt.

## À retenir

- `core.symlinks=false` écrit un fichier texte.
- Le mode 120000 les marque.
