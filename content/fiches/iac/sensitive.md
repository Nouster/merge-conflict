---
mot: SENSITIVE
titre: sensitive
niveau: 2
voir_aussi: [TFSTATE, VAULT, OUTPUT]
docs:
  - titre: Documentation de Terraform – Valeurs sensibles
    url: https://developer.hashicorp.com/terraform/language/values/variables#suppressing-values-in-cli-output
defis:
  - affirmation: "Une variable sensitive est chiffrée dans l'état."
    reponse: faux
    explication: "Elle est seulement masquée à l'écran."
    phrase: "Croire que la valeur est chiffrée : elle reste lisible dans l'état."
  - affirmation: "Une sortie qui utilise une valeur sensible doit être marquée sensible aussi."
    reponse: vrai
    explication: "Sinon Terraform refuse."
    phrase: "L'état doit être protégé à part."
---

## Définition

`sensitive = true` **masque** une valeur dans le plan et les sorties de Terraform. La valeur reste **en clair dans l'état** : il faut donc aussi protéger le backend.

## Analogie

Un écran de confidentialité sur un ordinateur : les voisins ne lisent plus, mais le fichier est toujours là.

## En pratique

```hcl
variable "mot_de_passe_base" {
  type      = string
  sensitive = true
}
```

## Pièges courants

- Croire que la valeur est chiffrée : elle reste lisible dans l'état.
- L'afficher dans un `output` non sensible : Terraform refuse.

## À retenir

- sensitive masque l'affichage, pas le stockage.
- L'état doit être protégé à part.
