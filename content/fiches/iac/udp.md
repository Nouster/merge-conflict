---
mot: UDP
titre: "UDP"
niveau: 1
voir_aussi: [PUBLIC, GATEWAY]
docs:
  - titre: "AWS – Règles des groupes de sécurité"
    url: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
defis:
  - affirmation: "UDP garantit que les paquets arrivent dans l'ordre."
    reponse: faux
    explication: "Il n'offre ni garantie d'arrivée ni ordre : c'est le rôle de TCP."
    phrase: "Croire qu'UDP garantit la livraison : il envoie sans vérifier."
  - affirmation: "UDP envoie des données sans ouvrir de connexion."
    reponse: vrai
    explication: "Chaque paquet part indépendamment, sans poignée de main."
    phrase: "UDP est un transport sans connexion."
---

## Définition

**UDP** est un protocole de transport **sans connexion** : on envoie des paquets sans vérifier qu'ils arrivent. Il est léger et rapide.

## Analogie

Des cartes postales : on les poste sans accusé de réception.

## En pratique

```hcl
ingress {
  protocol    = "udp" # DNS
  from_port   = 53
  to_port     = 53
  cidr_blocks = ["10.0.0.0/16"]
}
```

## Pièges courants

- Croire qu'UDP garantit la livraison : il envoie sans vérifier.
- Ouvrir un port en TCP alors que le service écoute en UDP.

## À retenir

- UDP est un transport sans connexion.
- TCP et UDP ont des ports distincts.
