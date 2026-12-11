---
mot: UNTRACKED
titre: Fichier non suivi
niveau: 1
voir_aussi: [TRACKED, ADD, GITIGNORE, STATUS]
docs:
  - titre: Documentation Git – git status
    url: https://git-scm.com/docs/git-status
defis:
  - affirmation: "Un fichier non suivi est protégé par Git."
    reponse: faux
    explication: "Git l'ignore : il n'est dans aucun commit et peut être perdu."
    phrase: "Croire qu'un nouveau fichier est sauvegardé : sans `git add` puis commit, il n'est nulle part."
  - affirmation: "`git add` fait passer un fichier non suivi sous suivi."
    reponse: vrai
    explication: "Il entre alors dans l'index."
    phrase: "Nouveau et inconnu de Git."
---

## Définition

Un fichier **non suivi** (*untracked*) est un fichier **nouveau que Git n'a jamais enregistré**. `git status` le liste à part, en rouge. Il n'est dans aucun commit.

## Analogie

Un invité qui n'est pas sur la liste : il est dans la salle, mais personne ne l'a noté.

## En pratique

```bash
touch notes.txt
git status                 # Untracked files: notes.txt
git add notes.txt          # il devient suivi
```

## Pièges courants

- Croire qu'un nouveau fichier est sauvegardé : sans `git add` puis commit, il n'est nulle part.
- Utiliser `git add .` sans regarder : des fichiers inutiles peuvent entrer.

## À retenir

- Nouveau et inconnu de Git.
- `git add` le fait entrer.
