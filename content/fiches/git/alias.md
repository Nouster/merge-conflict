---
mot: ALIAS
titre: Alias
niveau: 1
voir_aussi: [CONFIG, STATUS, LOG, COMMIT]
docs:
  - titre: Pro Git – Les alias Git
    url: https://git-scm.com/book/fr/v2/Les-branches-avec-Git-Les-alias-Git
defis:
  - affirmation: "Un alias remplace définitivement la commande d'origine."
    reponse: faux
    explication: "C'est un raccourci : la commande d'origine reste disponible."
    phrase: "Multiplier les alias sans les documenter : les collègues ne comprennent plus vos commandes."
  - affirmation: "Un alias se définit avec `git config`."
    reponse: vrai
    explication: "Par exemple `git config --global alias.st status`."
    phrase: "`git config --global alias.xx ...`."
---

## Définition

Un **alias** est un **raccourci** que l'on invente pour une commande Git longue : `git st` au lieu de `git status`. Il se déclare dans la configuration.

## Analogie

Un numéro abrégé dans un téléphone : un chiffre pour appeler un contact.

## En pratique

```bash
git config --global alias.st status
git config --global alias.lg "log --oneline --graph --all"
git st
git lg
```

## Pièges courants

- Multiplier les alias sans les documenter : les collègues ne comprennent plus vos commandes.
- Réutiliser le nom d'une vraie commande : confusion garantie.

## À retenir

- Un raccourci dans la configuration.
- `git config --global alias.xx ...`.
