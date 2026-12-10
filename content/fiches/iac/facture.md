---
mot: FACTURE
titre: Facture cloud
niveau: 3
voir_aussi: [FINOPS, TAGGING, INFRACOST]
docs:
  - titre: AWS – Budgets
    url: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html
defis:
  - affirmation: "La facture cloud est fixe chaque mois."
    reponse: faux
    explication: "Elle suit l'usage."
    phrase: "Découvrir le dépassement à la réception de la facture."
  - affirmation: "Une alerte de budget prévient avant que la facture n'explose."
    reponse: vrai
    explication: "Pas après."
    phrase: "Une alerte de budget prévient avant l'explosion."
---

## Définition

La **facture** cloud **suit l'usage** : une machine oubliée, un disque jamais supprimé ou un transfert de données inattendu la font grimper. Des **alertes de budget** et des tags par équipe permettent de réagir avant la fin du mois.

## Analogie

Une facture d'électricité : chaque appareil laissé allumé se paie.

## En pratique

```hcl
resource "aws_budgets_budget" "mensuel" {
  name         = "budget-mensuel"
  budget_type  = "COST"
  limit_amount = "500"
  limit_unit   = "USD"
  time_unit    = "MONTHLY"
}
```

## Pièges courants

- Découvrir le dépassement à la réception de la facture.
- Oublier les environnements de test allumés la nuit et le week-end.

## À retenir

- La facture cloud suit l'usage.
- Une alerte de budget prévient avant l'explosion.
