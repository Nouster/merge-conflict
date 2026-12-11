---
mot: INIT
titre: Init
niveau: 1
voir_aussi: [DEPOT, CLONE, GITIGNORE]
docs:
  - titre: Documentation Git – git init
    url: https://git-scm.com/docs/git-init
defis:
  - affirmation: "Pour un projet qui a déjà un dépôt distant, on fait `clone`, pas `init`."
    reponse: vrai
    explication: "`init` sert à un projet neuf."
    phrase: "Projet neuf : `init` ; projet existant : `clone`."
  - affirmation: "`git init` dans son dossier personnel est sans risque."
    reponse: faux
    explication: "Git suivrait tout le disque."
    phrase: "Lancer `git init` dans un dossier qui est déjà un dépôt, ou dans son dossier personnel : Git suivrait tout le disque."
---

## Définition

**`git init`** transforme le dossier courant en **dépôt Git** : elle crée le dossier caché `.git`, où vivra tout l'historique. On l'utilise pour un projet neuf ; pour un projet qui existe déjà ailleurs, on fait un `clone`.

## Analogie

Ouvrir un cahier neuf et écrire son nom sur la couverture : rien n'est encore écrit, mais tout ce qui suivra y sera rangé.

## En pratique

```bash
mkdir boutique && cd boutique
git init                  # crée boutique/.git
git status                # On branch main, No commits yet
```

## Pièges courants

- Lancer `git init` dans un dossier qui est déjà un dépôt, ou dans son dossier personnel : Git suivrait tout le disque.
- Faire `init` puis copier les fichiers d'un projet qui a déjà un dépôt distant : on perd son historique, il fallait un `clone`.

## À retenir

- Crée le dossier `.git` : le dépôt commence.
- Projet neuf : `init` ; projet existant : `clone`.
