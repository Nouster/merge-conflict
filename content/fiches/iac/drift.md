---
mot: DRIFT
titre: "Drift"
niveau: 3
voir_aussi: [TFSTATE]
docs:
  - titre: "Terraform – Gérer le drift"
    url: https://developer.hashicorp.com/terraform/tutorials/state/resource-drift
defis:
  - affirmation: "Terraform corrige le drift en continu, tout seul."
    reponse: faux
    explication: "Il ne le voit que lorsqu'on lance un plan ou un contrôle planifié."
    phrase: "Croire que l'outil surveille en permanence : sans exécution, rien n'est détecté."
  - affirmation: "Une modification faite à la main dans la console crée un drift."
    reponse: vrai
    explication: "La réalité ne correspond plus au code."
    phrase: "Retouche manuelle, donc drift."
---

## Définition

Le **drift** est l'**écart entre l'état réel** d'une infrastructure **et sa configuration**. Il rend les déploiements surprenants.

## Analogie

Un plan d'appartement qui n'indique pas la cloison ajoutée depuis.

## En pratique

```bash
terraform plan -refresh-only # montre ce qui a changé hors Terraform
terraform plan               # montre comment revenir au code
```

## Pièges courants

- Croire que l'outil surveille en permanence : sans exécution, rien n'est détecté.
- Appliquer sans lire : la correction manuelle utile est annulée.

## À retenir

- Retouche manuelle, donc drift.
- Se détecte avec un plan.
