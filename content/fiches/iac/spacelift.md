---
mot: SPACELIFT
titre: Spacelift
niveau: 3
voir_aussi: [ATLANTIS, POLICY, STACK]
docs:
  - titre: Documentation de Spacelift
    url: https://docs.spacelift.io/
defis:
  - affirmation: "Spacelift ne pilote que Terraform."
    reponse: faux
    explication: "Aussi Pulumi, Ansible et d'autres."
    phrase: "Croire qu'une plateforme remplace la relecture des plans."
  - affirmation: "Spacelift applique des règles écrites en Rego."
    reponse: vrai
    explication: "Comme OPA."
    phrase: "Ses règles s'écrivent en Rego."
---

## Définition

**Spacelift** est une **plateforme commerciale** d'automatisation d'infrastructure : elle lance Terraform, OpenTofu, Pulumi ou Ansible depuis Git, gère les états, les approbations et applique des règles **Rego**. Ses stacks peuvent s'enchaîner.

## Analogie

Une tour de contrôle qui gère les décollages de plusieurs compagnies.

## En pratique

```bash
# Lancer une exécution depuis la ligne de commande
spacectl stack deploy --id reseau-prod
```

## Pièges courants

- Croire qu'une plateforme remplace la relecture des plans.
- Multiplier les dépendances entre stacks sans les documenter.

## À retenir

- Spacelift orchestre plusieurs outils d'IaC depuis Git.
- Ses règles s'écrivent en Rego.
