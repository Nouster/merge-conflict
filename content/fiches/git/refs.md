---
mot: REFS
titre: Références
niveau: 2
voir_aussi: [REFSPEC, TRACKING, TAG, HEAD]
docs:
  - titre: Pro Git – Références Git
    url: https://git-scm.com/book/fr/v2/Git-Interne-Références-Git
defis:
  - affirmation: "Une branche contient les fichiers du projet."
    reponse: faux
    explication: "C'est un petit fichier qui contient le hash d'un commit."
    phrase: "Croire qu'une branche contient des fichiers : elle ne fait que désigner un commit."
  - affirmation: "`git show-ref` liste toutes les références."
    reponse: vrai
    explication: "Branches, tags et dépôts distants."
    phrase: "Un nom qui pointe vers un commit."
---

## Définition

Les **références** (*refs*) sont des **noms qui pointent vers des commits** : branches, tags, branches distantes. Elles sont rangées dans **`.git/refs/`**, chacune dans un petit fichier contenant un hash.

## Analogie

Les étiquettes sur les rayons d'une bibliothèque : le nom change, le livre reste.

## En pratique

```bash
cat .git/refs/heads/main        # a1b2c3d4...  le hash du dernier commit
git show-ref --heads            # liste des branches
```

## Pièges courants

- Croire qu'une branche contient des fichiers : elle ne fait que désigner un commit.
- Supprimer à la main un fichier de `.git/refs` : mieux vaut passer par Git.

## À retenir

- Un nom qui pointe vers un commit.
- Dossier `.git/refs`.
