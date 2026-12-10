---
mot: VERIFIER
titre: Vérifier son infrastructure
niveau: 3
voir_aussi: [LINTER, POLICY, TERRATEST]
docs:
  - titre: Documentation de Terraform – Tests
    url: https://developer.hashicorp.com/terraform/language/tests
defis:
  - affirmation: "Un plan sans erreur prouve que l'infrastructure fonctionnera."
    reponse: faux
    explication: "Il prouve seulement que le code se lit."
    phrase: "Ne garder que les tests de bout en bout : lents et chers, on les lance trop rarement."
  - affirmation: "On vérifie à plusieurs niveaux, du plus rapide au plus coûteux."
    reponse: vrai
    explication: "Analyse statique, règles, puis vrai déploiement."
    phrase: "Chaque étage attrape ce que le précédent ne voit pas."
---

## Définition

**Vérifier** une infrastructure se fait par étages, comme une pyramide de tests : d'abord le **formatage** et le **linter** (secondes), puis les **règles** sur le plan (OPA, Checkov), enfin des tests qui **déploient pour de vrai** (Terratest, Molecule) et contrôlent le résultat. Chaque étage attrape ce que le précédent ne voit pas.

## Analogie

Le contrôle d'un avion : check-list au sol, essais moteur, puis vol d'essai.

## En pratique

```bash
terraform fmt -check -recursive
terraform validate
tflint --recursive
checkov -d .
terraform test
```

## Pièges courants

- Ne garder que les tests de bout en bout : lents et chers, on les lance trop rarement.
- Ne garder que l'analyse statique : elle ne voit pas qu'un port est vraiment fermé.

## À retenir

- On vérifie par étages, du plus rapide au plus coûteux.
- Chaque étage attrape ce que le précédent ne voit pas.
