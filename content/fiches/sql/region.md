---
mot: REGION
titre: REGION
niveau: 3
voir_aussi: ["NODE", "REPLICATION", "CLUSTER"]
docs:
  - titre: "Documentation AWS CLI – create-db-instance"
    url: https://docs.aws.amazon.com/cli/latest/reference/rds/create-db-instance.html
defis:
  - affirmation: "Une région AWS est un seul datacenter."
    reponse: faux
    explication: "Une région regroupe plusieurs zones de disponibilité, chacune avec ses propres datacenters."
    phrase: "Une région regroupe plusieurs zones de disponibilité."
  - affirmation: "`eu-west-3` est la région AWS de Paris."
    reponse: vrai
    explication: "Choisir une région, c'est choisir où vivent les données."
    phrase: "`eu-west-3` est la région AWS de Paris."
---

## Définition

Une **région** (region) est une **zone géographique** où un fournisseur cloud héberge ses services, comme `eu-west-3` (Paris) chez AWS. Elle regroupe plusieurs zones de disponibilité.

## Analogie

Le choix d'une ville pour ouvrir un entrepôt : elle détermine où sont les stocks et les délais de livraison.

## En pratique

```text
aws rds create-db-instance ... --source-region eu-west-3
# réplique en lecture entre régions : la source est en eu-west-3
```

## Pièges courants

- Croire qu'une région est à l'abri d'une panne : une panne régionale touche tout ce qu'elle contient.
- Ignorer la latence : une réplique entre régions est plus lente et coûte du transfert de données.

## À retenir

- Une région regroupe plusieurs zones de disponibilité.
- `eu-west-3` est la région AWS de Paris.
- Une région = plusieurs zones de disponibilité.
- `eu-west-3` = Paris.
