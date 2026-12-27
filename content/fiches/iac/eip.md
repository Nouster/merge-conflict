---
mot: EIP
titre: Elastic IP
niveau: 2
voir_aussi: [TTL, AMI]
docs:
  - titre: AWS – Adresses Elastic IP
    url: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html
defis:
  - affirmation: "Une Elastic IP change à chaque redémarrage de l'instance."
    reponse: faux
    explication: "Elle reste réservée au compte."
    phrase: "Oublier une adresse réservée et inutilisée : elle est facturée."
  - affirmation: "Une Elastic IP peut passer d'une instance à une autre."
    reponse: vrai
    explication: "On la réassocie."
    phrase: "Adresse publique fixe."
---

## Définition

Une **EIP** (Elastic IP) est une **adresse IPv4 publique fixe** réservée sur ton compte AWS. Elle reste la même quand l'instance change.

## Analogie

Un numéro de téléphone qu'on garde en changeant d'appareil.

## En pratique

```hcl
resource "aws_eip" "web" {
  instance = aws_instance.web.id   # adresse fixe
  domain   = "vpc"
}
```

## Pièges courants

- Oublier une adresse réservée et inutilisée : elle est facturée.
- Croire que l'adresse publique par défaut survit à un arrêt : elle change.

## À retenir

- Adresse publique fixe.
- Déplaçable d'une instance à l'autre.
