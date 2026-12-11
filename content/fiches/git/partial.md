---
mot: PARTIAL
titre: Clone partiel
niveau: 3
voir_aussi: [SHALLOW, SPARSE, CLONE, MONOREPO]
docs:
  - titre: Documentation Git – git clone --filter
    url: https://git-scm.com/docs/git-clone#Documentation/git-clone.txt---filterltfilter-specgt
defis:
  - affirmation: "Un clone partiel a un historique tronqué."
    reponse: faux
    explication: "L'historique est complet ; ce sont les contenus de fichiers qu'il ne télécharge qu'à la demande."
    phrase: "Travailler hors ligne : les fichiers non encore téléchargés sont introuvables."
  - affirmation: "`--filter=blob:none` retarde le téléchargement des fichiers."
    reponse: vrai
    explication: "Git les récupère au moment d'en avoir besoin."
    phrase: "`--filter=blob:none`."
---

## Définition

Un **clone partiel** (`--filter=blob:none`) télécharge **tout l'historique** mais **pas le contenu des fichiers** : Git ne les récupère qu'à la **demande**, par exemple au moment d'un `checkout`.

## Analogie

Un catalogue complet sans les produits en stock : on commande l'article seulement quand on en a besoin.

## En pratique

```bash
git clone --filter=blob:none https://github.com/equipe/gros-depot.git
git log --oneline | head -3           # l'historique est là, tout de suite
git show HEAD:README.md                # ce fichier est téléchargé à ce moment
```

## Pièges courants

- Travailler hors ligne : les fichiers non encore téléchargés sont introuvables.
- Le confondre avec un clone superficiel (`--depth`), qui tronque l'historique.

## À retenir

- Historique complet, fichiers à la demande.
- `--filter=blob:none`.
