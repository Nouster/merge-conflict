---
mot: DANGLING
titre: Objet dangling
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Objet dangling
  url: https://git-scm.com/docs/git-fsck
defis:
- affirmation: Créer une branche sur un commit orphelin le protège du ménage.
  reponse: vrai
  explication: Git fsck retrouve les objets orphelins.
  phrase: Git fsck retrouve les objets orphelins
- affirmation: Un commit orphelin est détruit dès que plus aucune branche ne le désigne.
  reponse: faux
  explication: Git le garde un certain temps.
  phrase: 'Croire qu''un commit orphelin est effacé aussitôt : Git le garde un certain temps.'
---

## Définition

Un objet dangling n'est **désigné par aucune référence ni aucun autre objet**. Il reste dans la base jusqu'au ménage, ce qui permet souvent de le récupérer.

## Analogie

Un papier tombé sous le bureau, introuvable dans les classeurs mais pas encore jeté.

## En pratique

```bash
# lister les objets orphelins
git fsck --lost-found   # affiche dangling commit ...
git show HASH
git branch sauvetage HASH
```

## Pièges courants

- Croire qu'un commit orphelin est effacé aussitôt : Git le garde un certain temps.
- Lancer git gc --prune=now avant de récupérer : l'objet peut alors être détruit.

## À retenir

- Git fsck retrouve les objets orphelins
- Créer une branche dessus le sauve
