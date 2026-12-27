---
mot: "EXEC"
titre: "exec"
niveau: 3
voir_aussi: [DROP, BAD]
docs:
  - titre: "Documentation Git – exec"
    url: https://git-scm.com/docs/git-rebase
defis:
  - affirmation: "`exec` crée un commit avec la commande."
    reponse: faux
    explication: "Il l'exécute seulement."
    phrase: "Lancer une commande destructrice en boucle."
  - affirmation: "`--continue` reprend."
    reponse: vrai
    explication: "L'échec arrête le rebase."
    phrase: "L'échec arrête le rebase."
---

## Définition

**`exec`** **lance une commande** entre deux étapes d'un rebase.

## Analogie

Un contrôle qualité entre deux postes.

## En pratique

```bash
git rebase -i --exec "npm test" main
```

## Pièges courants

- Lancer une commande destructrice en boucle.
- Ignorer l'arrêt du rebase en cas d'échec.

## À retenir

- L'échec arrête le rebase.
- Chaque commit peut être testé.
