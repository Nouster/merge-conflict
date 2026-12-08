---
mot: SHOW
titre: Show
niveau: 3
voir_aussi: [LOG, DIFF, TAG, BLAME]
docs:
  - titre: Documentation Git – git show
    url: https://git-scm.com/docs/git-show
---

## Définition

**`git show`** affiche **un objet Git** en détail : pour un commit, son auteur, sa date, son message et son diff ; pour `version:chemin`, le contenu d'un fichier dans cette version.

## Analogie

Ouvrir une seule fiche du classeur et la lire en entier, au lieu de parcourir la liste des titres.

## En pratique

```bash
git show a1b2c3              # auteur, message et diff du commit
git show v1.2.0:pom.xml      # le fichier tel qu'il était en v1.2.0
git show --stat HEAD         # les fichiers touchés, sans le détail
```

## Pièges courants

- Confondre avec `log`, qui liste plusieurs commits sans leur diff par défaut.
- Oublier le `:` dans `v1.2.0:pom.xml` : Git cherche alors un commit et un chemin séparés.

## À retenir

- Un objet en détail : commit, tag ou fichier.
- `version:chemin` pour un fichier passé.
