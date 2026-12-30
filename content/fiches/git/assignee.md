---
mot: ASSIGNEE
titre: Assignee
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Assignee
  url: https://docs.github.com/en/issues/tracking-your-work-with-issues
defis:
- affirmation: L'assignee est la personne qui porte la tâche, le reviewer celle qui la relit.
  reponse: vrai
  explication: Il dit qui porte la tâche.
  phrase: Il dit qui porte la tâche
- affirmation: L'assignee d'une pull request est la personne chargée de la relire.
  reponse: faux
  explication: Le premier fait le travail, le second le relit.
  phrase: 'Confondre assignee et reviewer : le premier fait le travail, le second le relit.'
---

## Définition

L'assignee est **la personne chargée d'une issue ou d'une pull request**. Le désigner évite que deux personnes fassent le même travail, ou aucune.

## Analogie

Le prénom écrit à côté d'une corvée sur le tableau de la colocation.

## En pratique

```bash
# prendre une issue
gh issue edit 42 --add-assignee @me
# voir mes tâches
gh issue list --assignee @me
# tickets libres
gh issue list --search "no:assignee"
```

## Pièges courants

- Confondre assignee et reviewer : le premier fait le travail, le second le relit.
- Laisser un ticket assigné sans y toucher : il faut se retirer pour libérer la place.

## À retenir

- Il dit qui porte la tâche
- La relecture est un rôle séparé
