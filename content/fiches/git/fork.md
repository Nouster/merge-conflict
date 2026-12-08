---
mot: FORK
titre: Fork
niveau: 2
voir_aussi: [REMOTE, ORIGIN, PULLREQUEST, CLONE]
docs:
  - titre: GitHub Docs – About forks
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/about-forks
defis:
  - affirmation: "Fork et clone désignent la même copie."
    reponse: faux
    explication: "Le fork est une copie sur la plateforme, le clone une copie locale."
    phrase: "Confondre fork (copie sur la plateforme) et clone (copie locale)."
  - affirmation: "On contribue depuis un fork par une pull request."
    reponse: vrai
    explication: "Sans avoir les droits d'écriture sur l'original."
    phrase: "On contribue par pull request."
---

## Définition

Un **fork** est une copie d'un dépôt sur **son propre compte** d'une plateforme (GitHub, GitLab). On y a tous les droits, on y pousse ses branches, puis on propose ses changements au projet d'origine par une **pull request**. Ce n'est pas une commande Git, mais une fonctionnalité de la plateforme.

## Analogie

Photocopier la recette d'un chef pour l'essayer chez soi, puis lui proposer ses améliorations : il reste libre de les accepter.

## En pratique

```bash
# Après avoir cliqué sur « Fork » sur GitHub
git clone https://github.com/moi/projet.git
cd projet
git remote add upstream https://github.com/auteur/projet.git
git fetch upstream
git rebase upstream/main          # rester à jour avec l'original
```

## Pièges courants

- Travailler sur la branche `main` du fork : la pull request devient confuse.
- Ne jamais se resynchroniser avec l'original : le fork prend du retard.
- Confondre fork (copie sur la plateforme) et clone (copie locale).

## À retenir

- Copie sur son compte, pour contribuer sans droits d'écriture.
- `upstream` = l'original.
- On contribue par pull request.
