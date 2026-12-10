---
mot: VALIDATE
titre: validate
niveau: 1
voir_aussi: [FORMAT, PLAN, HCL]
docs:
  - titre: Documentation de Terraform – terraform validate
    url: https://developer.hashicorp.com/terraform/cli/commands/validate
defis:
  - affirmation: "`validate` vérifie que les ressources existent dans le cloud."
    reponse: faux
    explication: "Il ne contacte pas le cloud."
    phrase: "Croire qu'un code validé se déploiera sans erreur : le cloud peut encore refuser."
  - affirmation: "`validate` repère un argument inconnu ou une référence cassée."
    reponse: vrai
    explication: "Avant tout plan."
    phrase: "Il repère un argument inconnu ou une référence cassée."
---

## Définition

`validate` vérifie que les fichiers `.tf` sont **cohérents** : syntaxe, arguments connus, références valides. Il ne contacte **pas le cloud**, donc il est rapide, mais il demande un `init` préalable pour connaître les providers.

## Analogie

Relire un formulaire avant de l'envoyer : cases remplies, dates au bon format.

## En pratique

```bash
terraform init -backend=false
terraform validate
```

## Pièges courants

- Croire qu'un code validé se déploiera sans erreur : le cloud peut encore refuser.
- Le lancer sans `init` et ne pas comprendre l'erreur sur les providers.

## À retenir

- `validate` vérifie le code sans contacter le cloud.
- Il repère un argument inconnu ou une référence cassée.
