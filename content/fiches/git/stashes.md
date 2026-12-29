---
mot: STASHES
titre: Stashes
niveau: 1
voir_aussi: []
docs:
- titre: git-scm.com
  url: https://git-scm.com/docs/git-stash
defis:
- affirmation: Une pile de travaux rangés.
  reponse: vrai
  explication: Les stashes sont des travaux mis de côté pour revenir à un dossier propre.
  phrase: Une pile de travaux rangés.
- affirmation: 'Bonne idée : en accumuler.'
  reponse: faux
  explication: Au bout d'un mois, personne ne sait ce qu'ils contiennent.
  phrase: 'En accumuler : au bout d''un mois, personne ne sait ce qu''ils contiennent.'
---

## Définition

Les **stashes** sont des travaux mis de côté pour revenir à un dossier propre. Ils s'empilent.

## Analogie

Des dossiers posés en pile sur un coin du bureau.

## En pratique

```bash
git stash push -m "wip" # range le travail en cours
```

## Pièges courants

- En accumuler : au bout d'un mois, personne ne sait ce qu'ils contiennent.
- Oublier les fichiers non suivis : il faut l'option `-u`.

## À retenir

- Une pile de travaux rangés.
- `git stash pop` reprend le dernier.
