---
mot: FORMAT
titre: Formater le code
niveau: 1
voir_aussi: [VALIDATE, HCL, LINTER]
docs:
  - titre: Documentation de Terraform – terraform fmt
    url: https://developer.hashicorp.com/terraform/cli/commands/fmt
defis:
  - affirmation: "`fmt` corrige les erreurs de logique du code."
    reponse: faux
    explication: "Il ne touche qu'à la mise en forme."
    phrase: "Mélanger un changement de format et un vrai changement dans le même commit : la relecture est noyée."
  - affirmation: "`fmt -check` échoue si un fichier n'est pas bien formaté."
    reponse: vrai
    explication: "Pratique en intégration continue."
    phrase: "`fmt -check` refuse le code mal formaté en CI."
---

## Définition

**Formater**, c'est remettre le code au **style standard** : indentation, alignement des `=`. `terraform fmt` (ou `tofu fmt`) le fait tout seul. En intégration continue, `fmt -check` refuse le code mal formaté.

## Analogie

Un correcteur qui remet la ponctuation et les marges, sans changer le sens du texte.

## En pratique

```bash
# Corriger sur place, puis vérifier en CI
terraform fmt -recursive
terraform fmt -check -recursive
```

## Pièges courants

- Mélanger un changement de format et un vrai changement dans le même commit : la relecture est noyée.
- Croire que le code est correct parce qu'il est bien formaté.

## À retenir

- `fmt` ne change que la mise en forme.
- `fmt -check` refuse le code mal formaté en CI.
