---
mot: RULESET
titre: "Ruleset TFLint"
niveau: 3
voir_aussi: [TFLINT, VALIDATE, LINTER]
docs:
  - titre: "TFLint – Architecture des plugins"
    url: https://github.com/terraform-linters/tflint/blob/master/docs/developer-guide/architecture.md
defis:
  - affirmation: "TFLint connaît toutes les règles AWS sans aucun plugin."
    reponse: faux
    explication: "Les règles AWS viennent d'un ruleset à déclarer et installer."
    phrase: "Oublier le plugin du fournisseur : ses règles ne sont pas vérifiées."
  - affirmation: "`tflint --init` installe les rulesets déclarés dans `.tflint.hcl`."
    reponse: vrai
    explication: "Il les télécharge avant l'analyse."
    phrase: "Déclarer, puis `tflint --init`."
---

## Définition

Un **ruleset** est un **plugin de règles** pour TFLint, souvent propre à un fournisseur. Le cœur de l'outil reste léger et chacun ajoute les règles utiles.

## Analogie

Un guide de voyage par pays : on n'emporte que ceux des pays visités.

## En pratique

```hcl
plugin "aws" {
  enabled = true # charge les règles AWS
  version = "0.30.0"
  source  = "github.com/terraform-linters/tflint-ruleset-aws"
}
```

## Pièges courants

- Oublier le plugin du fournisseur : ses règles ne sont pas vérifiées.
- Ne pas fixer la version : les règles changent d'une exécution à l'autre.

## À retenir

- Déclarer, puis `tflint --init`.
- Déclaré dans `.tflint.hcl`.
