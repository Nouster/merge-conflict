---
mot: LOOSE
titre: Objet isolé
niveau: 3
voir_aussi: [PACKFILE, BLOB, REPACK, FSCK]
docs:
  - titre: Pro Git – Packfiles
    url: https://git-scm.com/book/fr/v2/Les-tripes-de-Git-Packfiles
defis:
  - affirmation: "Un objet isolé (« loose ») est compressé avec les autres dans un packfile."
    reponse: faux
    explication: "Il est stocké seul dans un fichier ; c'est `gc` qui le regroupe ensuite."
    phrase: "Lancer `gc` en boucle : inutile, Git le déclenche tout seul quand il y a trop d'objets."
  - affirmation: "Un dépôt qui accumule trop d'objets isolés devient lent."
    reponse: vrai
    explication: "`git gc` les regroupe."
    phrase: "`git gc` les range."
---

## Définition

Un objet **isolé** (*loose*) est un objet Git **stocké seul dans son propre fichier** sous `.git/objects/`. Chaque nouveau commit en crée plusieurs ; `git gc` les **regroupe** ensuite en packfile.

## Analogie

Des feuilles volantes sur un bureau, avant d'être classées dans un classeur.

## En pratique

```bash
git count-objects -v        # count: nombre d'objets isolés, in-pack: ceux déjà regroupés
ls .git/objects/ab/         # dossiers formés des deux premiers caractères du hash
git gc
```

## Pièges courants

- Lancer `gc` en boucle : inutile, Git le déclenche tout seul quand il y a trop d'objets.
- Compter les objets isolés pour estimer la taille de l'historique : une partie est dans des packfiles.

## À retenir

- Un objet = un fichier, avant le regroupement.
- `git gc` les range.
