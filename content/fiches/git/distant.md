---
mot: DISTANT
titre: Dépôt distant
niveau: 1
voir_aussi: [LOCAL, PUSH, PULL, CLONE]
docs:
  - titre: Documentation Git – git remote
    url: https://git-scm.com/docs/git-remote
defis:
  - affirmation: "Un dépôt distant doit être sur Internet."
    reponse: faux
    explication: "Il peut être sur un serveur interne ou même un autre dossier."
    phrase: "Oublier de le configurer après `git init` : `git push` répond qu'il n'y en a pas."
  - affirmation: "`origin` est le nom habituel du dépôt distant d'où l'on a cloné."
    reponse: vrai
    explication: "`git remote -v` en donne l'adresse."
    phrase: "`push` envoie, `pull` récupère."
---

## Définition

Un **dépôt distant** (*remote*) est une copie du projet **hébergée ailleurs** (GitHub, GitLab, un serveur). On y envoie avec `push` et on y récupère avec `pull`.

## Analogie

Le tableau d'affichage de l'équipe : chacun recopie ses notes pour que tout le monde les voie.

## En pratique

```bash
git remote -v              # origin  https://github.com/equipe/projet.git
git push origin main       # envoie sur le dépôt distant
```

## Pièges courants

- Oublier de le configurer après `git init` : `git push` répond qu'il n'y en a pas.
- Confondre `origin/main` (copie locale de la branche distante) et `main`.

## À retenir

- Hébergé ailleurs, `origin` par défaut.
- `push` envoie, `pull` récupère.
