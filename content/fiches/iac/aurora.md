---
mot: AURORA
titre: Amazon Aurora
niveau: 2
voir_aussi: [REGION]
docs:
  - titre: Documentation d'AWS – Présentation d'Aurora
    url: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html
defis:
  - affirmation: "Amazon Aurora est une base de données NoSQL."
    reponse: faux
    explication: "C'est une base relationnelle, compatible MySQL et PostgreSQL."
    phrase: "La prendre pour du NoSQL : Aurora est relationnelle."
  - affirmation: "Aurora existe en version compatible PostgreSQL."
    reponse: vrai
    explication: "Elle propose aussi une version compatible MySQL."
    phrase: "Aurora parle MySQL ou PostgreSQL."
---

## Définition

**Aurora** est la base **relationnelle** conçue par AWS, compatible avec MySQL ou PostgreSQL. Son stockage est **répliqué sur plusieurs zones** pour résister aux pannes.

## Analogie

Un classeur dont des copies sont tenues à jour dans plusieurs bâtiments.

## En pratique

```hcl
resource "aws_rds_cluster" "db" {
  engine = "aurora-postgresql"   # le moteur choisi
  master_username = "admin_db"
  manage_master_user_password = true
}
```

## Pièges courants

- La prendre pour du NoSQL : Aurora est relationnelle.
- Croire que la réplication remplace les sauvegardes.

## À retenir

- Aurora parle MySQL ou PostgreSQL.
- Compatible MySQL ou PostgreSQL.
