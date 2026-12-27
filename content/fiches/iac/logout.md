---
mot: LOGOUT
titre: "terraform logout"
niveau: 1
voir_aussi: [TERRAFORM, PASSWORD, CLOUD]
docs:
  - titre: Documentation de Terraform – logout
    url: https://developer.hashicorp.com/terraform/cli/commands/logout
defis:
  - affirmation: "`terraform logout` révoque le jeton sur le serveur."
    reponse: faux
    explication: "Il le supprime seulement du poste."
    phrase: "Croire le jeton révoqué : il reste valide côté serveur."
  - affirmation: "Sans nom d'hôte, la commande vise `app.terraform.io`."
    reponse: vrai
    explication: "C'est la valeur par défaut."
    phrase: "Par défaut, elle vise `app.terraform.io`."
---

## Définition

**`terraform logout`** **supprime du poste** le jeton d'API enregistré par `terraform login`.

## Analogie

Jeter sa copie d'une clé : la serrure, elle, l'accepte toujours.

## En pratique

```bash
terraform login    # enregistre un jeton
terraform logout   # l'efface du poste, sans le révoquer
```

## Pièges courants

- Croire le jeton révoqué : il reste valide côté serveur.
- Oublier de préciser le nom d'hôte pour un autre serveur.

## À retenir

- Efface le jeton local.
- Par défaut, elle vise `app.terraform.io`.
