---
mot: DETAILED
titre: "-detailed-exitcode"
niveau: 3
voir_aussi: [PLAN, TRACE]
docs:
  - titre: "Terraform – Commande plan"
    url: https://developer.hashicorp.com/terraform/cli/commands/plan
defis:
  - affirmation: "Avec `-detailed-exitcode`, le code 2 signale une erreur."
    reponse: faux
    explication: "L'erreur est le code 1 ; le 2 annonce des changements."
    phrase: "Faire échouer la CI sur le code 2 comme sur une erreur."
  - affirmation: "Cette option aide à détecter une dérive en CI."
    reponse: vrai
    explication: "Le code de sortie dit si le plan contient des changements."
    phrase: "Trois codes : 0, 1 et 2."
---

## Définition

L'option **`-detailed-exitcode`** de `terraform plan` indique par le **code de sortie** s'il y a des changements.

## Analogie

Un feu tricolore : vert rien à faire, rouge panne, orange quelque chose à traiter.

## En pratique

```bash
terraform plan -detailed-exitcode
echo $? # 0 rien, 1 erreur, 2 changements
```

## Pièges courants

- Faire échouer la CI sur le code 2 comme sur une erreur.
- Lancer un script avec `set -e` sans prévoir le code 2.

## À retenir

- Trois codes : 0, 1 et 2.
- 2 = changements à appliquer.
