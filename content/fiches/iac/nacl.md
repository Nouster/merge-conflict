---
mot: NACL
titre: NACL
niveau: 1
voir_aussi: []
docs:
- titre: docs.aws.amazon.com
  url: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html
defis:
- affirmation: Filtre de sous-réseau.
  reponse: vrai
  explication: Une network ACL filtre le trafic à l'entrée et à la sortie d'un sous-réseau, sans mémoire des connexions..
  phrase: Filtre de sous-réseau.
- affirmation: 'Bonne idée : oublier le trafic de retour.'
  reponse: faux
  explication: La connexion est bloquée.
  phrase: 'Oublier le trafic de retour : la connexion est bloquée.'
---

## Définition

Une **network ACL** filtre le trafic à l'entrée et à la sortie d'un sous-réseau, sans mémoire des connexions.

## Analogie

Un vigile à l'entrée du quartier, qui contrôle aussi à la sortie.

## En pratique

```hcl
resource "aws_network_acl" "web" {
  vpc_id = aws_vpc.main.id
}
```

## Pièges courants

- Oublier le trafic de retour : la connexion est bloquée.
- La confondre avec un groupe de sécurité : ce dernier protège une interface et suit les connexions.

## À retenir

- Filtre de sous-réseau.
- Sans état.
