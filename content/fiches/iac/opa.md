---
mot: OPA
titre: Open Policy Agent
niveau: 3
voir_aussi: [REGO, CONFTEST, POLICY]
docs:
  - titre: Documentation d'Open Policy Agent
    url: https://www.openpolicyagent.org/docs/latest/
defis:
  - affirmation: "OPA ne sert qu'à Terraform."
    reponse: faux
    explication: "C'est un moteur de règles généraliste."
    phrase: "Écrire des règles sans tests : une règle cassée laisse tout passer."
  - affirmation: "OPA reçoit du JSON et répond par une décision."
    reponse: vrai
    explication: "Autoriser, refuser, avec un message."
    phrase: "Le même moteur sert à l'infrastructure, aux API et à Kubernetes."
---

## Définition

**OPA** (Open Policy Agent) est un **moteur de règles** généraliste de la CNCF. On lui donne des données en JSON (un plan Terraform, une requête Kubernetes) et des règles en **Rego** ; il répond par une décision. Le même moteur sert à l'infrastructure, aux API et à Kubernetes.

## Analogie

Un arbitre qui applique le règlement, quel que soit le sport, pourvu qu'on lui donne le règlement.

## En pratique

```bash
terraform show -json tfplan > plan.json
opa eval --data regles/ --input plan.json "data.terraform.deny"
```

## Pièges courants

- Écrire des règles sans tests : une règle cassée laisse tout passer.
- Donner à OPA le code HCL brut au lieu du plan JSON : il ne voit pas les valeurs calculées.

## À retenir

- OPA évalue des règles Rego sur des données JSON.
- Le même moteur sert à l'infrastructure, aux API et à Kubernetes.
