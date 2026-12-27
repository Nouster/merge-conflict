---
mot: ACM
titre: AWS Certificate Manager
niveau: 3
voir_aussi: [CLOUD, IAM]
docs:
  - titre: Documentation AWS Certificate Manager
    url: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
defis:
  - affirmation: "Un certificat ACM d'une région quelconque convient à CloudFront."
    reponse: faux
    explication: "CloudFront exige un certificat en `us-east-1`."
    phrase: "Créer le certificat CloudFront hors de `us-east-1` : il n'est pas proposé."
  - affirmation: "ACM peut renouveler automatiquement les certificats qu'il délivre."
    reponse: vrai
    explication: "La validation doit rester en place, par exemple en DNS."
    phrase: "ACM délivre et renouvelle."
---

## Définition

**ACM** (AWS Certificate Manager) **délivre et renouvelle** les **certificats TLS** utilisés par les services AWS comme les répartiteurs de charge.

## Analogie

Un service qui renouvelle ta carte d'identité avant qu'elle expire.

## En pratique

```hcl
resource "aws_acm_certificate" "site" {
  domain_name       = "exemple.com"
  validation_method = "DNS"  # permet le renouvellement
}
```

## Pièges courants

- Créer le certificat CloudFront hors de `us-east-1` : il n'est pas proposé.
- Supprimer l'enregistrement DNS de validation : le renouvellement échoue.

## À retenir

- ACM délivre et renouvelle.
- Validation DNS à conserver.
