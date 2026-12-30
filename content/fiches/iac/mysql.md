---
mot: MYSQL
titre: MySQL géré
niveau: 3
voir_aussi: [EFS, SPOT]
docs:
  - titre: "AWS – RDS pour MySQL"
    url: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_MySQL.html
defis:
  - affirmation: "Avec un MySQL géré, il faut installer soi-même le serveur."
    reponse: faux
    explication: "Le fournisseur installe et maintient le serveur."
    phrase: "Service géré : pas d'installation."
  - affirmation: "MySQL est une base de données relationnelle."
    reponse: vrai
    explication: "Les données sont dans des tables interrogées en SQL."
    phrase: "MySQL parle SQL."
---

## Définition

**MySQL** est une **base de données relationnelle** libre. En service géré (RDS par exemple), le fournisseur s'occupe du serveur et des sauvegardes.

## Analogie

Louer un entrepôt avec gardien : on range ses cartons, sans entretenir le bâtiment.

## En pratique

```hcl
resource "aws_db_instance" "app" {
  engine              = "mysql"   # le moteur
  instance_class      = "db.t3.micro"
  allocated_storage   = 20
  username            = "admin"
  manage_master_user_password = true
}
```

## Pièges courants

- Écrire le mot de passe dans le code.
- Laisser la base accessible depuis Internet.

## À retenir

- Service géré : pas d'installation.
- MySQL parle SQL.
