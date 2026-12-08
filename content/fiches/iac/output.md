---
mot: OUTPUT
titre: Output
niveau: 3
voir_aussi: [STATE, APPLY, TERRAFORM]
docs:
  - titre: Terraform – Valeurs de sortie
    url: https://developer.hashicorp.com/terraform/language/values/outputs
defis:
  - affirmation: "`sensitive = true` chiffre la valeur dans l'état."
    reponse: faux
    explication: "Elle est masquée à l'écran mais reste en clair dans l'état."
    phrase: "Croire que `sensitive = true` chiffre la valeur : elle est masquée à l'écran mais reste en clair dans l'état."
  - affirmation: "`terraform output ip` affiche la valeur de la sortie `ip`."
    reponse: vrai
    explication: "Une fois l'`apply` fait."
    phrase: "`terraform output ip` la relit."
---

## Définition

Un **output** expose une **valeur calculée** après l'`apply` : adresse IP d'un serveur, identifiant, URL. On la relit avec `terraform output`, ou un autre outil (Ansible, par exemple) peut la récupérer.

## Analogie

Le ticket de caisse : une fois l'achat fait, il récapitule ce qui t'intéresse.

## En pratique

```hcl
output "ip" {
  value = aws_instance.web.public_ip
}

output "mot_de_passe_db" {
  value     = aws_db_instance.main.password
  sensitive = true
}
```

```bash
terraform output ip
```

## Pièges courants

- Croire que `sensitive = true` chiffre la valeur : elle est masquée à l'écran mais reste en clair dans l'état.
- Chercher la valeur avant le premier `apply` : elle n'existe pas encore.

## À retenir

- Expose une valeur : adresse, identifiant.
- `terraform output ip` la relit.
- `sensitive` masque à l'écran, pas dans l'état.
