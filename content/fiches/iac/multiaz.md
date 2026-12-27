---
mot: MULTIAZ
titre: "Multi-AZ"
niveau: 3
voir_aussi: [ARN, DDOS]
docs:
  - titre: "Amazon RDS – Déploiements Multi-AZ"
    url: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html
defis:
  - affirmation: "Multi-AZ remplace les sauvegardes d'une base."
    reponse: faux
    explication: "Une suppression est aussi répliquée sur la copie de secours."
    phrase: "Croire que la réplique dispense de sauvegarder."
  - affirmation: "Un déploiement RDS Multi-AZ peut basculer automatiquement vers une copie de secours."
    reponse: vrai
    explication: "La copie se trouve dans une autre zone de disponibilité."
    phrase: "La bascule est automatique en cas de panne."
---

## Définition

**Multi-AZ** répartit un service sur **plusieurs zones de disponibilité**. Si l'une tombe, une copie prend le relais.

## Analogie

Garder un double des clés chez un voisin d'un autre immeuble.

## En pratique

```hcl
resource "aws_db_instance" "db" {
  instance_class = "db.t3.micro"
  multi_az       = true # copie dans une autre zone
  # moteur, stockage et identifiants omis
}
```

## Pièges courants

- Croire que la réplique dispense de sauvegarder.
- Confondre la copie de secours avec un réplica de lecture.

## À retenir

- La bascule est automatique en cas de panne.
- Disponibilité, pas sauvegarde.
