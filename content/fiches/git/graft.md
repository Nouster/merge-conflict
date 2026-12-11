---
mot: GRAFT
titre: Greffe d'historique
niveau: 3
voir_aussi: [PARENT, DAG, REECRITURE, DEPOT]
docs:
  - titre: Documentation Git – git replace
    url: https://git-scm.com/docs/git-replace
defis:
  - affirmation: "Une greffe d'historique change les hash existants."
    reponse: faux
    explication: "Elle ne change rien : elle ajoute un remplacement local."
    phrase: "Croire que c'est partagé : un remplacement est local, il faut le pousser (`refs/replace/*`)."
  - affirmation: "`git replace --graft` colle un ancien historique à un dépôt neuf."
    reponse: vrai
    explication: "Le commit « adopte » un autre comme parent."
    phrase: "Local par défaut."
---

## Définition

Une **greffe** (*graft*) est un **faux lien de parenté** : on dit à Git qu'un commit a pour parent un autre commit, afin de **recoller deux historiques**, par exemple après une migration. `git replace --graft` la crée.

## Analogie

Recoller deux moitiés d'un arbre généalogique par un lien qui n'existait pas avant.

## En pratique

```bash
git replace --graft a1b2c3d 9f8e7d6      # a1b2c3d adopte 9f8e7d6 comme parent
git log --oneline --graph                # l'historique est maintenant continu
git filter-repo --force                  # pour rendre le remplacement permanent
```

## Pièges courants

- Croire que c'est partagé : un remplacement est local, il faut le pousser (`refs/replace/*`).
- Rendre la greffe permanente sans prévenir l'équipe : les hash changent.

## À retenir

- Faux parent, historique recollé.
- Local par défaut.
