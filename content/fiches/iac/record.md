---
mot: RECORD
titre: "Record DNS"
niveau: 1
voir_aussi: [AWS, ZONE, TERRAFORM]
docs:
  - titre: Fournisseur AWS de Terraform – aws_route53_record
    url: https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/route53_record
defis:
  - affirmation: "Un changement de record est vu partout à l'instant."
    reponse: faux
    explication: "Les résolveurs gardent l'ancienne réponse en cache jusqu'à la fin du TTL."
    phrase: "Attendre un effet immédiat : le TTL garde l'ancienne réponse en cache."
  - affirmation: "Un record de type `A` associe un nom à une adresse IPv4."
    reponse: vrai
    explication: "C'est le type le plus courant."
    phrase: "Type `A` : un nom vers une IPv4."
---

## Définition

Un **record** est une **entrée d'une zone DNS** : un nom, un type (`A`, `CNAME`…) et une valeur. Il permet de joindre un service par son nom.

## Analogie

Une ligne d'un annuaire : en face d'un nom, le numéro à appeler.

## En pratique

```hcl
resource "aws_route53_record" "www" {
  zone_id = var.zone_id
  name    = "www"
  type    = "A"          # nom -> IPv4
  ttl     = 300
  records = ["203.0.113.10"]
}
```

## Pièges courants

- Attendre un effet immédiat : le TTL garde l'ancienne réponse en cache.
- Confondre la zone DNS et la zone de disponibilité du cloud.

## À retenir

- Un nom, un type, une valeur.
- Type `A` : un nom vers une IPv4.
