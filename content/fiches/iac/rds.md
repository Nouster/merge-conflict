---
mot: RDS
titre: "Amazon RDS"
niveau: 3
voir_aussi: [VPC, TERRAFORM]
docs:
  - titre: "AWS – Qu'est-ce qu'Amazon RDS ?"
    url: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html
defis:
  - affirmation: "Avec RDS, tu administres toi-même le système du serveur."
    reponse: faux
    explication: "AWS gère la machine et son système."
    phrase: "Chercher à s'y connecter en SSH : on n'accède qu'à la base."
  - affirmation: "RDS peut faire des sauvegardes automatiques."
    reponse: vrai
    explication: "On règle leur durée de conservation."
    phrase: "Les sauvegardes automatiques sont intégrées."
---

## Définition

**RDS** est le service AWS de **bases de données gérées** : sauvegardes, correctifs et bascule sont pris en charge pour que tu te concentres sur les données.

## Analogie

Une voiture en leasing avec entretien compris : tu conduis, le garage s'occupe du moteur.

## En pratique

```hcl
resource "aws_db_instance" "db" {
  engine            = "postgres" # moteur géré
  instance_class    = "db.t3.micro"
  allocated_storage = 20
  username          = "app"
  manage_master_user_password = true
}
```

## Pièges courants

- Chercher à s'y connecter en SSH : on n'accède qu'à la base.
- Exposer la base publiquement.

## À retenir

- Les sauvegardes automatiques sont intégrées.
- Protéger les données avant de détruire.
