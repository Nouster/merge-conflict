---
mot: DRAFT
titre: Brouillon
niveau: 2
voir_aussi: [REVIEWER, CHECKS, PROTECTION, TEMPLATE]
docs:
  - titre: GitHub – PR en brouillon
    url: https://docs.github.com/fr/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/changing-the-stage-of-a-pull-request
defis:
  - affirmation: "Une PR en brouillon peut être fusionnée comme une autre."
    reponse: faux
    explication: "La fusion est bloquée tant qu'elle n'est pas marquée « Ready for review »."
    phrase: "Laisser un brouillon dormir des semaines : la branche s'éloigne de `main`."
  - affirmation: "Ouvrir une PR en brouillon permet de recueillir des avis tôt."
    reponse: vrai
    explication: "Le travail est visible, sans demander de revue formelle."
    phrase: "`gh pr ready` pour la finaliser."
---

## Définition

Une **pull request en brouillon** (*draft*) est une PR **visible mais pas prête** : on ne peut pas la fusionner et les relecteurs ne sont pas sollicités. On la passe en **« Ready for review »** quand elle est terminée.

## Analogie

Un plan d'architecte affiché « version provisoire » : on le montre pour discuter, pas pour construire.

## En pratique

```bash
gh pr create --draft --title "WIP : panier"
gh pr ready 42            # la passe en « prête à relire »
```

## Pièges courants

- Laisser un brouillon dormir des semaines : la branche s'éloigne de `main`.
- La mettre « prête » avant que les vérifications ne passent.

## À retenir

- Visible, pas fusionnable.
- `gh pr ready` pour la finaliser.
