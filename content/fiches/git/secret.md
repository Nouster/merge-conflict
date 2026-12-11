---
mot: SECRET
titre: Secret dans le dépôt
niveau: 3
voir_aussi: [FUITE, ROTATION, FILTER, TOKEN]
docs:
  - titre: GitHub – Supprimer des données sensibles d'un dépôt
    url: https://docs.github.com/fr/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
defis:
  - affirmation: "Supprimer un fichier secret dans un nouveau commit suffit à le retirer."
    reponse: faux
    explication: "Il reste dans l'historique : n'importe qui peut le retrouver."
    phrase: "Supprimer le fichier et croire le problème réglé."
  - affirmation: "Un secret poussé doit être considéré comme compromis."
    reponse: vrai
    explication: "On le révoque et on le remplace, avant même de nettoyer l'historique."
    phrase: "Révoquer d'abord, nettoyer ensuite."
---

## Définition

Un **secret** est un **mot de passe, une clé ou un jeton** qui n'a rien à faire dans le dépôt. Une fois **commité**, il reste dans l'**historique** : le supprimer du fichier ne suffit pas.

## Analogie

Une clé laissée sous le paillasson : l'enlever après coup ne change rien pour ceux qui l'ont déjà vue.

## En pratique

```bash
echo ".env" >> .gitignore               # ne jamais le suivre
git log --all --oneline -- .env        # le fichier a-t-il déjà été commité ?
git filter-repo --path .env --invert-paths    # le retirer de l'historique
```

## Pièges courants

- Supprimer le fichier et croire le problème réglé.
- Réécrire l'historique sans révoquer le secret : une copie existe peut-être déjà.

## À retenir

- Dans l'historique, donc compromis.
- Révoquer d'abord, nettoyer ensuite.
