---
mot: GATEWAY
titre: "Passerelle (gateway)"
niveau: 1
voir_aussi: [PUBLIC, PRIVATE, RESOURCE]
docs:
  - titre: "AWS – Passerelle internet"
    url: https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html
defis:
  - affirmation: "Attacher une passerelle internet suffit à rendre toutes les machines joignables."
    reponse: faux
    explication: "Il faut aussi une route, une adresse publique et des règles de sécurité ouvertes."
    phrase: "Croire que la passerelle suffit : sans route ni adresse publique, rien ne passe."
  - affirmation: "Une passerelle internet relie un VPC à internet."
    reponse: vrai
    explication: "C'est la porte entre le réseau du VPC et l'extérieur."
    phrase: "Elle relie le réseau privé à l'extérieur."
---

## Définition

Une **gateway** est un **point de passage** entre deux réseaux. Sur AWS, la passerelle internet permet à un VPC d'échanger avec l'extérieur.

## Analogie

La porte d'un immeuble : sans elle, personne n'entre ni ne sort. Mais il faut encore connaître le chemin jusqu'à l'appartement.

## En pratique

```hcl
resource "aws_internet_gateway" "gw" {
  vpc_id = aws_vpc.main.id # la porte du VPC
}
```

## Pièges courants

- Croire que la passerelle suffit : sans route ni adresse publique, rien ne passe.
- La confondre avec une passerelle NAT, qui ne permet que les connexions sortantes.

## À retenir

- Elle relie le réseau privé à l'extérieur.
- Il faut aussi une route.
