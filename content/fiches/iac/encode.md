---
mot: ENCODE
titre: "yamlencode et jsonencode"
niveau: 3
voir_aussi: [BASE, HCL]
docs:
  - titre: "Terraform – Fonction yamlencode"
    url: https://developer.hashicorp.com/terraform/language/functions/yamlencode
defis:
  - affirmation: "`yamlencode` lit un fichier YAML et le convertit en valeur."
    reponse: faux
    explication: "C'est `yamldecode` qui lit ; `yamlencode` écrit."
    phrase: "Inverser `encode` et `decode`."
  - affirmation: "`jsonencode` évite d'écrire une politique JSON à la main."
    reponse: vrai
    explication: "On décrit la structure en HCL et Terraform produit le texte."
    phrase: "La fonction gère guillemets et virgules."
---

## Définition

**`yamlencode`** et **`jsonencode`** **écrivent une valeur** Terraform sous forme de texte, sans le composer à la main.

## Analogie

Dicter à un secrétaire qui met la lettre au bon format.

## En pratique

```hcl
output "conf" {
  value = yamlencode({ replicas = 2 })
}
```

## Pièges courants

- Inverser `encode` et `decode`.
- Comparer le texte produit à un fichier écrit à la main : la mise en forme diffère.

## À retenir

- La fonction gère guillemets et virgules.
- `encode` écrit, `decode` lit.
