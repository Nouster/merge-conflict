---
mot: DOMAIN
titre: Nom de domaine
niveau: 1
voir_aussi: [DNS, HTTPS, TLS]
docs:
  - titre: Registre Terraform – Domaine API Gateway
    url: https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_domain_name
defis:
  - affirmation: "Acheter un nom de domaine suffit à mettre un site en ligne."
    reponse: faux
    explication: "Il faut aussi un hébergement et un enregistrement DNS."
    phrase: "Croire qu'un nom de domaine héberge le site : il ne fait que le nommer."
  - affirmation: "Un nom de domaine doit être renouvelé."
    reponse: vrai
    explication: "Il est réservé pour une durée limitée."
    phrase: "Un domaine se loue et se renouvelle."
---

## Définition

Un **nom de domaine** (*domain*) est le **nom lisible** d'un service, comme `exemple.fr`. Le **DNS** le relie à une adresse.

## Analogie

L'enseigne d'une boutique : elle aide à la trouver, mais n'est pas la boutique.

## En pratique

```hcl
resource "aws_api_gateway_domain_name" "api" {
  domain_name              = "api.exemple.fr"  # nom public
  regional_certificate_arn = var.certificat_arn
  endpoint_configuration {
    types = ["REGIONAL"]
  }
}
```

## Pièges courants

- Croire qu'un nom de domaine héberge le site : il ne fait que le nommer.
- Oublier le renouvellement : le service devient injoignable sous ce nom.

## À retenir

- Un domaine se loue et se renouvelle.
- Le DNS le traduit en adresse.
