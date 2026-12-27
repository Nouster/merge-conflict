---
mot: ALIAS
titre: Alias de provider
niveau: 2
voir_aussi: [PROVIDER, MODULE]
docs:
  - titre: Documentation de Terraform – Configuration des providers
    url: https://developer.hashicorp.com/terraform/language/providers/configuration
defis:
  - affirmation: "Une ressource choisit toute seule la configuration avec `alias`."
    reponse: faux
    explication: "Il faut l'indiquer avec `provider = aws.nom`."
    phrase: "Oublier `provider =` : la configuration par défaut est utilisée."
  - affirmation: "`alias` permet deux régions pour un même provider."
    reponse: vrai
    explication: "Chaque configuration a son nom."
    phrase: "Un nom par configuration en plus."
---

## Définition

**`alias`** **nomme une configuration supplémentaire d'un même provider**, par exemple pour une autre région.

## Analogie

Deux lignes téléphoniques : on précise laquelle utiliser.

## En pratique

```hcl
provider "aws" {
  alias  = "usa" # seconde configuration
  region = "us-east-1"
}
resource "aws_s3_bucket" "b" {
  provider = aws.usa
}
```

## Pièges courants

- Oublier `provider =` : la configuration par défaut est utilisée.
- Croire qu'un module enfant reçoit l'alias tout seul : le passer avec `providers`.

## À retenir

- Un nom par configuration en plus.
- On l'utilise avec `aws.nom`.
