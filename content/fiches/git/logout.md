---
mot: "LOGOUT"
titre: "Déconnexion"
niveau: 1
voir_aussi: ["LOGIN", "SESSION"]
docs:
  - titre: "Documentation GitHub – Déconnexion"
    url: https://docs.github.com/en/account-and-profile
defis:
  - affirmation: "Fermer le terminal révoque le jeton."
    reponse: faux
    explication: "Il faut se déconnecter."
    phrase: "Rester connecté sur un ordinateur partagé."
  - affirmation: "On peut aussi révoquer depuis le site."
    reponse: vrai
    explication: "On se déconnecte d'une machine partagée."
    phrase: "On se déconnecte d'une machine partagée."
---

## Définition

Le **logout** **ferme la session** : `gh auth logout` retire le jeton de la machine.

## Analogie

Rendre sa clé en partant.

## En pratique

```bash
gh auth logout
gh auth status
```

## Pièges courants

- Rester connecté sur un ordinateur partagé.
- Croire que fermer le terminal déconnecte.

## À retenir

- On se déconnecte d'une machine partagée.
- Le jeton local est retiré.
