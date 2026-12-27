---
mot: TRIM
titre: Fonctions trim
niveau: 3
voir_aussi: [TERRAFORM, FORMAT]
docs:
  - titre: Documentation Terraform – trim
    url: https://developer.hashicorp.com/terraform/language/functions/trim
defis:
  - affirmation: "`trim(\"hello\", \"ho\")` retire le mot exact « ho »."
    reponse: faux
    explication: "Le second argument est un ensemble de caractères : il reste `ell`."
    phrase: "Confondre `trim` et `trimsuffix` : le premier retire des caractères, pas un mot."
  - affirmation: "`trimspace` retire les espaces et retours à la ligne en début et fin."
    reponse: vrai
    explication: "Le texte du milieu est conservé."
    phrase: "`trimspace` nettoie les bords."
---

## Définition

Les fonctions **`trim`** **rognent les bords** d'un texte : `trimspace` (blancs), `trimprefix`, `trimsuffix` (texte exact) et `trim` (caractères choisis).

## Analogie

Couper les bords d'une photo sans toucher au centre.

## En pratique

```hcl
locals {
  env  = trimspace("  prod\n")        # "prod"
  ver  = trimprefix("v1.2", "v")      # "1.2"
  nom  = trimsuffix("app.zip", ".zip") # "app"
}
```

## Pièges courants

- Confondre `trim` et `trimsuffix` : le premier retire des caractères, pas un mot.
- Lire un fichier avec `file()` et oublier le retour à la ligne final.

## À retenir

- `trimspace` nettoie les bords.
- Préfixe et suffixe : texte exact.
