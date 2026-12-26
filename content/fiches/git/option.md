---
mot: "OPTION"
titre: "Option de commande"
niveau: 1
voir_aussi: ["COMMAND"]
docs:
  - titre: "Documentation Git – Option de commande"
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "Une option s'écrit toujours sans tiret."
    reponse: faux
    explication: "Elle commence par `-` ou `--`."
    phrase: "Ajouter une option trouvée en ligne sans la lire."
  - affirmation: "`git help` liste les options."
    reponse: vrai
    explication: "Une option courte a un tiret."
    phrase: "Une option courte a un tiret."
---

## Définition

Une **option** **modifie le comportement** d'une commande, comme `-m` ou `--all`.

## Analogie

Un supplément sur une commande au restaurant.

## En pratique

```bash
git log --oneline
git status -s
```

## Pièges courants

- Ajouter une option trouvée en ligne sans la lire.
- Confondre option courte et longue.

## À retenir

- Une option courte a un tiret.
- Une option longue en a deux.
