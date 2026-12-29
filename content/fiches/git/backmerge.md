---
mot: BACKMERGE
titre: Backmerge
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Backmerge
  url: https://git-scm.com/docs/git-merge
defis:
- affirmation: Après un correctif sur main, il faut le reporter dans develop.
  reponse: vrai
  explication: Après un hotfix, reporter main vers develop.
  phrase: Après un hotfix, reporter main vers develop
- affirmation: Un correctif fait sur main arrive tout seul dans develop.
  reponse: faux
  explication: Sans retour, le bug réapparaît à la livraison suivante.
  phrase: 'Corriger seulement en production : sans retour, le bug réapparaît à la livraison suivante.'
---

## Définition

Un backmerge **reporte la branche de production vers la branche de développement**. Il évite qu'un correctif livré soit oublié à la version suivante.

## Analogie

Recopier sur le brouillon la rature faite en urgence sur l'original.

## En pratique

```bash
git switch develop
git pull
# ramener le correctif de main
git merge --no-ff main
git push
```

## Pièges courants

- Corriger seulement en production : sans retour, le bug réapparaît à la livraison suivante.
- Attendre la prochaine version : plus l'écart grandit, plus les conflits sont lourds.

## À retenir

- Après un hotfix, reporter main vers develop
- Le faire tout de suite limite les conflits
