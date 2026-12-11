---
mot: ORIGIN
titre: origin
niveau: 2
voir_aussi: [REMOTE, CLONE, PUSH, FETCH]
docs:
  - titre: Documentation Git – git remote
    url: https://git-scm.com/docs/git-remote
defis:
  - affirmation: "`origin` est un mot-clé spécial de Git."
    reponse: faux
    explication: "C'est une simple convention, renommable."
    phrase: "Une simple convention, renommable."
  - affirmation: "Dans un fork cloné, `origin` désigne le fork, pas le projet original."
    reponse: vrai
    explication: "L'original s'appelle souvent `upstream`."
    phrase: "Supposer que `origin` est le projet d'origine dans un fork : c'est le fork."
---

## Définition

**`origin`** est le nom donné **par défaut** au dépôt distant d'où l'on a cloné. Ce n'est qu'une convention : on peut le renommer. Les branches distantes correspondantes s'appellent `origin/main`, `origin/feat/…`.

## Analogie

« Maison » dans le GPS : ce n'est pas une adresse magique, juste le nom qu'on a donné à l'adresse de départ.

## En pratique

```bash
git remote -v                    # origin  https://github.com/moi/projet.git
git push origin main
git branch -r                    # origin/main, origin/feat/panier
git remote set-url origin git@github.com:moi/projet.git
```

## Pièges courants

- Croire que `origin` est un mot-clé spécial de Git.
- Confondre `origin/main` (copie locale de l'état distant, mise à jour par fetch) et le serveur lui-même.
- Supposer que `origin` est le projet d'origine dans un fork : c'est le fork.

## À retenir

- Nom par défaut du distant cloné.
- Une simple convention, renommable.
- `origin/main` se met à jour avec `fetch`.
