---
mot: REVERT
titre: "git revert"
niveau: 1
voir_aussi: [STATIC, DEV, HTTP]
docs:
  - titre: "Documentation Git – git revert"
    url: https://git-scm.com/docs/git-revert
defis:
  - affirmation: "`git revert` crée un commit qui en annule un autre."
    reponse: vrai
    explication: "L'historique reste intact."
    phrase: "Annule par un nouveau commit."
  - affirmation: "`git revert` efface le commit de l'historique."
    reponse: faux
    explication: "Annuler un merge demande de choisir le parent."
    phrase: "`revert` n'efface rien : le commit d'origine reste visible."
---

## Définition

**git revert** ajoute un commit qui annule un commit précédent. L'historique reste intact.

## Analogie

Une écriture d'annulation en comptabilité.

## En pratique

```bash
git revert a1b2c3   # nouveau commit inverse
```

## Pièges courants

- `revert` n'efface rien : le commit d'origine reste visible.
- Annuler un merge demande de choisir le parent.

## À retenir

- Annule par un nouveau commit.
- Sûr sur une branche partagée.
