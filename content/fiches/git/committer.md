---
mot: COMMITTER
titre: Committer
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Committer
  url: https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History
defis:
- affirmation: Un cherry-pick fait par toi conserve l'auteur et t'inscrit comme committer.
  reponse: vrai
  explication: Auteur et committer sont deux champs distincts.
  phrase: Auteur et committer sont deux champs distincts
- affirmation: Un cherry-pick fait de toi l'auteur du changement copié.
  reponse: faux
  explication: Un cherry-pick garde l'auteur et change le committer.
  phrase: 'Confondre auteur et committer : un cherry-pick garde l''auteur et change le committer.'
---

## Définition

Le committer est **la personne qui a créé l'objet commit**, distincte de l'auteur du changement. Git garde les deux pour tracer qui a écrit et qui a intégré.

## Analogie

La lettre écrite par une personne et postée par une autre, avec les deux noms sur l'enveloppe.

## En pratique

```bash
# auteur puis committer
git log -1 --format="%an / %cn"
git log -1 --format=fuller
# après un amend, seul le committer change
git commit --amend --no-edit
```

## Pièges courants

- Confondre auteur et committer : un cherry-pick garde l'auteur et change le committer.
- Croire que git log affiche les deux par défaut : il faut l'option --format=fuller.

## À retenir

- Auteur et committer sont deux champs distincts
- Réécrire un commit change le committer
