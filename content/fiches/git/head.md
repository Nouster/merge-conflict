---
mot: HEAD
titre: HEAD
niveau: 2
voir_aussi: [BRANCHE, CHECKOUT, RESET, REFLOG]
docs:
  - titre: Pro Git – Les branches en bref
    url: https://git-scm.com/book/fr/v2/Les-branches-avec-Git-Les-branches-en-bref
defis:
  - affirmation: "`git reflog` retrouve des commits « perdus » en detached HEAD."
    reponse: vrai
    explication: "Pas de panique."
    phrase: "Paniquer : `git reflog` retrouve les commits « perdus »."
  - affirmation: "`HEAD^2` désigne le commit d'il y a deux commits."
    reponse: faux
    explication: "C'est `HEAD~2` ; `HEAD^2` est le second parent d'un merge."
    phrase: "Confondre `HEAD~1` (parent) et `HEAD^2` (second parent d'un merge)."
---

## Définition

**HEAD** indique où l'on se trouve : en général il pointe vers la **branche courante**, qui pointe elle-même vers son dernier commit. `HEAD~1` désigne le commit précédent, `HEAD~3` trois commits en arrière. En état **« detached HEAD »**, il pointe directement sur un commit.

## Analogie

Le marque-page d'un livre : il montre la page où vous en êtes, et on peut le déplacer pour relire un chapitre précédent.

## En pratique

```bash
cat .git/HEAD                 # ref: refs/heads/main
git log --oneline -1 HEAD~1   # le commit précédent
git switch --detach HEAD~3    # detached HEAD : lecture du passé
git switch -c essai           # garder des commits faits en detached HEAD
```

## Pièges courants

- Faire des commits en detached HEAD puis changer de branche : ils deviennent difficiles à retrouver.
- Confondre `HEAD~1` (parent) et `HEAD^2` (second parent d'un merge).
- Paniquer : `git reflog` retrouve les commits « perdus ».

## À retenir

- HEAD = où je suis.
- `HEAD~n` = n commits en arrière.
- En detached HEAD, créer une branche pour garder son travail.
