---
mot: KMS
titre: KMS
niveau: 3
voir_aussi: [SOPS, IAM, SENSITIVE]
docs:
  - titre: Documentation d'AWS – Key Management Service
    url: https://docs.aws.amazon.com/kms/latest/developerguide/overview.html
defis:
  - affirmation: "On télécharge la clé KMS pour chiffrer en local."
    reponse: faux
    explication: "Elle ne sort jamais du service."
    phrase: "Donner le droit de déchiffrer à tout le monde : la clé ne protège plus rien."
  - affirmation: "Chaque usage d'une clé KMS est journalisé."
    reponse: vrai
    explication: "Qui a déchiffré quoi, et quand."
    phrase: "Chaque usage est journalisé."
---

## Définition

Un **KMS** (Key Management Service) est un service géré de **clés de chiffrement**. La clé maîtresse **ne quitte jamais** le service : on lui demande de chiffrer ou de déchiffrer, et chaque usage est **journalisé**. Les droits d'usage passent par IAM.

## Analogie

Un notaire qui garde le sceau : on lui apporte le document, il ne prête jamais le tampon.

## En pratique

```hcl
resource "aws_kms_key" "etat" {
  description         = "Chiffrement de l'état Terraform"
  enable_key_rotation = true
}
```

## Pièges courants

- Donner le droit de déchiffrer à tout le monde : la clé ne protège plus rien.
- Supprimer une clé encore utilisée : les données chiffrées deviennent illisibles.

## À retenir

- La clé maîtresse ne quitte jamais le service.
- Chaque usage est journalisé.
