---
mot: LINTER
titre: Linter
niveau: 2
voir_aussi: [MOLECULE, FORMAT, VALIDATE]
docs:
  - titre: Documentation d'ansible-lint
    url: https://ansible.readthedocs.io/projects/lint/
defis:
  - affirmation: "Un linter exécute le code pour trouver les bugs."
    reponse: faux
    explication: "Il le lit sans l'exécuter."
    phrase: "Désactiver toutes les règles qui gênent au lieu de corriger le code."
  - affirmation: "ansible-lint signale une tâche sans nom ou une commande non idempotente."
    reponse: vrai
    explication: "Les mauvaises pratiques."
    phrase: "Il signale les mauvaises pratiques."
---

## Définition

Un **linter** relit le code **sans l'exécuter** et signale les erreurs et les mauvaises pratiques. Pour Ansible, c'est `ansible-lint` ; pour Terraform, `tflint`. On le lance en premier, car il est rapide.

## Analogie

Un correcteur d'orthographe : il souligne sans réécrire.

## En pratique

```bash
ansible-lint playbooks/site.yml
```

## Pièges courants

- Désactiver toutes les règles qui gênent au lieu de corriger le code.
- Ne le lancer qu'à la main : sa place est en intégration continue.

## À retenir

- Un linter lit le code sans l'exécuter.
- Il signale les mauvaises pratiques.
