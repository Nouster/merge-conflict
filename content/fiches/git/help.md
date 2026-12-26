---
mot: "HELP"
titre: "git help"
niveau: 1
voir_aussi: ["CONFIG", "STATUS"]
docs:
  - titre: "Documentation Git – git help"
    url: https://git-scm.com/docs/git-help
defis:
  - affirmation: "`git help` modifie le dépôt."
    reponse: faux
    explication: "La commande ne fait que documenter."
    phrase: "Chercher sur le web avant de lire l'aide locale."
  - affirmation: "`git help -a` liste les commandes."
    reponse: vrai
    explication: "`git help <commande>` ouvre le manuel."
    phrase: "`git help <commande>` ouvre le manuel."
---

## Définition

**`git help`** ouvre le **manuel** d'une autre commande Git, directement dans le terminal.

## Analogie

La notice rangée dans la boîte de l'appareil.

## En pratique

```bash
git help commit
git commit -h
git help -a
```

## Pièges courants

- Chercher sur le web avant de lire l'aide locale.
- Ne pas savoir quitter le manuel : la touche `q` suffit.

## À retenir

- `git help <commande>` ouvre le manuel.
- `-h` affiche un résumé court.
