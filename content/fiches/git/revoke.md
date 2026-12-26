---
mot: "REVOKE"
titre: "Révoquer"
niveau: 2
voir_aussi: [ROTATE, EXPIRY]
docs:
  - titre: "Documentation GitHub – Révoquer"
    url: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/token-expiration-and-revocation
defis:
  - affirmation: "Effacer un jeton de sa machine le révoque."
    reponse: faux
    explication: "Il reste valable côté serveur."
    phrase: "Supprimer le fichier qui contient le jeton sans révoquer."
  - affirmation: "On révoque au moindre doute."
    reponse: vrai
    explication: "La révocation est immédiate."
    phrase: "La révocation est immédiate."
---

## Définition

**Révoquer**, c'est **retirer la validité** d'un jeton ou d'un accès.

## Analogie

Faire opposition sur sa carte.

## En pratique

```bash
gh auth logout
```

## Pièges courants

- Supprimer le fichier qui contient le jeton sans révoquer.
- Attendre l'expiration après une fuite.

## À retenir

- La révocation est immédiate.
- Elle vient avant de nettoyer.
