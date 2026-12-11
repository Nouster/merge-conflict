---
mot: TFLINT
titre: TFLint
niveau: 3
voir_aussi: [LINTER, VALIDATE, CHECKOV]
docs:
  - titre: Documentation de TFLint
    url: https://github.com/terraform-linters/tflint
defis:
  - affirmation: "TFLint fait double emploi avec `terraform validate`."
    reponse: faux
    explication: "Il voit ce que validate ignore."
    phrase: "Oublier `tflint --init` : les greffons ne sont pas installés."
  - affirmation: "Avec le greffon AWS, TFLint repère un type de machine qui n'existe pas."
    reponse: vrai
    explication: "Avant le plan."
    phrase: "Il voit ce que validate ignore."
---

## Définition

**TFLint** est un **linter** pour Terraform. Là où `validate` vérifie la syntaxe, TFLint connaît les règles de chaque **cloud** grâce à des greffons : type de machine inexistant, version de base obsolète, variables déclarées mais jamais utilisées.

## Analogie

Un relecteur spécialisé qui connaît le jargon du métier, en plus de l'orthographe.

## En pratique

```bash
cat > .tflint.hcl <<'HCL'
plugin "aws" {
  enabled = true
  version = "0.30.0"
  source  = "github.com/terraform-linters/tflint-ruleset-aws"
}
HCL
tflint --init
tflint --recursive
```

## Pièges courants

- Oublier `tflint --init` : les greffons ne sont pas installés.
- Croire qu'il remplace un scanner de sécurité : ce n'est pas son rôle.

## À retenir

- TFLint connaît les règles propres à chaque cloud.
- Il voit ce que validate ignore.
