---
mot: SNAPSHOT
titre: Snapshot
niveau: 1
voir_aussi: [COMMIT, DIFF, ADD]
docs:
  - titre: Pro Git – Rudiments de Git
    url: https://git-scm.com/book/fr/v2/D%C3%A9marrage-rapide-Rudiments-de-Git
defis:
  - affirmation: "Git stocke des instantanés complets, pas des diffs."
    reponse: vrai
    explication: "Les diffs sont calculés à la demande."
    phrase: "Les diffs sont calculés, pas stockés."
  - affirmation: "Un fichier inchangé est dupliqué à chaque commit."
    reponse: faux
    explication: "Les fichiers identiques sont partagés."
    phrase: "Les fichiers identiques sont partagés."
---

## Définition

Git ne stocke pas une suite de différences, mais un **instantané** (*snapshot*) complet du projet à chaque commit. Pour économiser la place, un fichier inchangé n'est pas recopié : le nouvel instantané pointe vers la version déjà stockée. C'est ce qui rend les changements de branche et les comparaisons si rapides.

## Analogie

Un album de photos de groupe : à chaque photo tout le monde est là, mais ceux qui n'ont pas bougé ne sont pas re-photographiés, on réutilise leur portrait.

## En pratique

```bash
git cat-file -p HEAD            # le commit pointe vers un arbre (tree)
git cat-file -p 'HEAD^{tree}'   # l'arbre liste les fichiers (blobs) de l'instantané
git count-objects -vH           # taille de la base d'objets
```

## Pièges courants

- Croire que Git stocke des diffs : `git diff` les calcule à la demande.
- Versionner de gros fichiers binaires qui changent souvent : chaque version est stockée.
- Penser qu'un fichier inchangé est dupliqué à chaque commit.

## À retenir

- Un commit = un instantané complet.
- Les fichiers identiques sont partagés.
- Les diffs sont calculés, pas stockés.
