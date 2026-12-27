---
mot: SECRET
titre: Secret
niveau: 1
voir_aussi: [VAULT, SOPS, SENSITIVE]
docs:
  - titre: Documentation de Terraform – Données sensibles
    url: https://developer.hashicorp.com/terraform/language/manage-sensitive-data
defis:
  - affirmation: "Marquer une variable sensitive chiffre sa valeur dans le state."
    reponse: faux
    explication: "sensitive masque l'affichage ; la valeur reste lisible dans le state."
    phrase: "Croire que sensitive chiffre : il faut aussi protéger le fichier d'état."
  - affirmation: "Un secret ne doit pas être écrit en clair dans un dépôt."
    reponse: vrai
    explication: "On le garde dans un coffre-fort ou chiffré."
    phrase: "Un secret se range hors du code, ou chiffré."
---

## Définition

Un **secret** est une **donnée sensible** (mot de passe, jeton, clé) qui donne un accès. Il ne s'écrit **jamais en clair** dans le code.

## Analogie

La clé de la maison : on ne la colle pas sur la porte.

## En pratique

```bash
ansible-vault encrypt_string 'm0t-de-passe' --name 'db_password'
```

## Pièges courants

- Croire que sensitive chiffre : il faut aussi protéger le fichier d'état.
- Le laisser apparaître dans les journaux de la CI.

## À retenir

- Un secret se range hors du code, ou chiffré.
- Une fuite impose de le renouveler.
