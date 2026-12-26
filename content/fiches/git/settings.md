---
mot: "SETTINGS"
titre: "Réglages"
niveau: 1
voir_aussi: ["ACCESS"]
docs:
  - titre: "Documentation GitHub – Réglages"
    url: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features
defis:
  - affirmation: "Tout visiteur peut changer les réglages."
    reponse: faux
    explication: "Il faut être administrateur."
    phrase: "Changer la visibilité sans réfléchir."
  - affirmation: "`gh repo edit` change certains réglages."
    reponse: vrai
    explication: "Les réglages du dépôt demandent des droits."
    phrase: "Les réglages du dépôt demandent des droits."
---

## Définition

**Settings** rassemble les **réglages d'un dépôt ou d'un compte** : accès, branches, secrets.

## Analogie

Le tableau électrique de la maison.

## En pratique

```bash
gh repo edit --description "Jeu"
gh repo view
```

## Pièges courants

- Changer la visibilité sans réfléchir.
- Partager les droits d'administration trop largement.

## À retenir

- Les réglages du dépôt demandent des droits.
- On y gère branches et secrets.
