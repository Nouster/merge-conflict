---
mot: "COMMAND"
titre: "Commande"
niveau: 1
voir_aussi: ["OPTION", "CLI"]
docs:
  - titre: "Documentation Git – Commande"
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "Toute commande Git est sans risque."
    reponse: faux
    explication: "Certaines effacent du travail."
    phrase: "Copier une commande sans la comprendre."
  - affirmation: "Les commandes Git commencent par `git`."
    reponse: vrai
    explication: "`git help` explique une commande."
    phrase: "`git help` explique une commande."
---

## Définition

Une **commande** est ce que l'on **tape au terminal** pour demander une action, comme `git status`.

## Analogie

Un ordre donné à voix haute à un assistant.

## En pratique

```bash
git help -a
git status
```

## Pièges courants

- Copier une commande sans la comprendre.
- Oublier que certaines commandes effacent du travail.

## À retenir

- `git help` explique une commande.
- Une commande peut avoir des options.
