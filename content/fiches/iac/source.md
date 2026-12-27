---
mot: SOURCE
titre: "source (bloc module)"
niveau: 1
voir_aussi: [MODULE, REGISTRY, INIT]
docs:
  - titre: "Documentation de Terraform – Source des modules"
    url: https://developer.hashicorp.com/terraform/language/modules/sources
defis:
  - affirmation: "`source` peut seulement désigner un dossier local."
    reponse: faux
    explication: "Il accepte aussi un registre ou un dépôt Git."
    phrase: "Changer `source` sans relancer `terraform init`."
  - affirmation: "Un bloc `module` a besoin de `source`."
    reponse: vrai
    explication: "Terraform doit savoir où trouver le code du module."
    phrase: "`source` dit où trouver le code d'un module."
---

## Définition

**`source`** est l'argument d'un bloc `module` qui indique **où trouver son code** : dossier local, registre ou dépôt Git.

## Analogie

La référence d'un livre : elle dit sur quelle étagère le prendre.

## En pratique

```hcl
module "vpc" {
  source = "./modules/vpc"  # chemin local
}
```

## Pièges courants

- Changer `source` sans relancer `terraform init`.
- Écrire `modules/vpc` sans `./` : le chemin n'est pas traité comme local.

## À retenir

- `source` dit où trouver le code d'un module.
- Un chemin local commence par `./` ou `../`.
