---
mot: NIC
titre: Carte réseau (NIC)
niveau: 2
voir_aussi: [LAN, CIDR]
docs:
  - titre: Documentation d'AWS – Interfaces réseau
    url: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html
defis:
  - affirmation: "Une machine ne peut avoir qu'une seule carte réseau."
    reponse: faux
    explication: "Elle peut en avoir plusieurs, physiques ou virtuelles."
    phrase: "Croire qu'une machine n'a qu'une adresse : chaque carte a la sienne."
  - affirmation: "Dans AWS, une ENI joue le rôle d'une carte réseau virtuelle."
    reponse: vrai
    explication: "On l'attache à une instance."
    phrase: "Une carte peut être virtuelle."
---

## Définition

Une **NIC** (Network Interface Card) est la **carte réseau** par laquelle une machine communique.

## Analogie

La boîte aux lettres d'une maison : une maison peut en avoir plusieurs.

## En pratique

```hcl
resource "aws_network_interface" "eth" {
  subnet_id = aws_subnet.a.id # carte virtuelle (ENI)
}
```

## Pièges courants

- Croire qu'une machine n'a qu'une adresse : chaque carte a la sienne.
- Ouvrir un port sur la machine sans vérifier le groupe de sécurité de la carte.

## À retenir

- Une carte peut être virtuelle.
- Physique ou virtuelle.
