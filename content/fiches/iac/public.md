---
mot: PUBLIC
titre: "Public"
niveau: 1
voir_aussi: [PRIVATE, GATEWAY]
docs:
  - titre: "AWS – Adresses IP d'un VPC"
    url: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-ip-addressing.html
defis:
  - affirmation: "Une machine avec une adresse publique accepte forcément toutes les connexions."
    reponse: faux
    explication: "Les groupes de sécurité filtrent toujours le trafic."
    phrase: "Croire que public veut dire ouvert à tout : les règles de sécurité filtrent."
  - affirmation: "Une adresse publique est joignable depuis internet."
    reponse: vrai
    explication: "À condition que le routage et les règles l'autorisent."
    phrase: "Public signifie exposé à internet."
---

## Définition

En cloud, **public** désigne une adresse ou un sous-réseau **joignable depuis internet**. On n'y place que ce qui doit être exposé.

## Analogie

La vitrine d'un magasin, visible de la rue, contrairement à la réserve.

## En pratique

```hcl
resource "aws_subnet" "web" {
  vpc_id     = aws_vpc.main.id
  cidr_block = "10.0.1.0/24"
  map_public_ip_on_launch = true # adresse publique
}
```

## Pièges courants

- Croire que public veut dire ouvert à tout : les règles de sécurité filtrent.
- Placer une base de données dans un sous-réseau public.

## À retenir

- Public signifie exposé à internet.
- Exposer le minimum.
