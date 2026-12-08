---
mot: CLOUD
titre: Cloud
niveau: 1
voir_aussi: [PROVISIONING, TERRAFORM]
docs:
  - titre: Terraform – Les fournisseurs (providers)
    url: https://developer.hashicorp.com/terraform/language/providers
defis:
  - affirmation: "Le cloud fonctionne sans machines physiques."
    reponse: faux
    explication: "Ce sont des machines bien réelles, dans les centres de données du fournisseur."
    phrase: "Croire que le cloud n'a pas de machines physiques : ce sont celles des centres de données d'un fournisseur."
  - affirmation: "Une ressource cloud oubliée continue d'être facturée."
    reponse: vrai
    explication: "Elle coûte tant qu'elle existe."
    phrase: "Laisser tourner une machine de test : elle est facturée tant qu'elle existe."
---

## Définition

Le **cloud** désigne des serveurs, du stockage et des services **loués à la demande** chez un fournisseur (AWS, Azure, Google Cloud) et facturés à l'usage. On les crée en quelques secondes, souvent par une API.

## Analogie

L'électricité du réseau : tu ne construis pas la centrale, tu paies ce que tu consommes.

## En pratique

```bash
aws ec2 describe-instances --query 'Reservations[].Instances[].InstanceId'
```

## Pièges courants

- Laisser tourner une machine de test : elle est facturée tant qu'elle existe.
- Croire que le cloud n'a pas de machines physiques : ce sont celles des centres de données d'un fournisseur.

## À retenir

- Ressources louées à la demande.
- Créées par API, donc décrites en code.
