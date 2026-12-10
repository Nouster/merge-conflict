---
mot: SENTINEL
titre: Sentinel
niveau: 3
voir_aussi: [POLICY, OPA, PLAN]
docs:
  - titre: Documentation de Sentinel
    url: https://developer.hashicorp.com/sentinel/docs
defis:
  - affirmation: "Sentinel est un outil libre utilisable avec n'importe quel Terraform."
    reponse: faux
    explication: "Il est réservé aux offres payantes de HashiCorp."
    phrase: "Tout mettre en strict dès le départ : la première urgence se bloque."
  - affirmation: "Une règle Sentinel « soft-mandatory » peut être forcée par une personne autorisée."
    reponse: vrai
    explication: "Les autres niveaux : consultatif et strict."
    phrase: "Trois niveaux : consultatif, souple, strict."
---

## Définition

**Sentinel** est le langage de **policy as code** de HashiCorp, exécuté entre `plan` et `apply` dans ses offres payantes. Une règle peut être consultative (avertit), souple (forçable par un responsable) ou stricte (bloque toujours).

## Analogie

Un douanier entre le plan et le chantier, avec trois niveaux de sévérité.

## En pratique

```bash
cat > taille.sentinel <<'SENT'
import "tfplan/v2" as tfplan
main = rule {
  all tfplan.resource_changes as _, rc {
    rc.type is not "aws_instance" or
    rc.change.after.instance_type in ["t3.micro", "t3.small"]
  }
}
SENT
sentinel apply taille.sentinel
```

## Pièges courants

- Tout mettre en strict dès le départ : la première urgence se bloque.
- Confondre Sentinel et OPA : même idée, langages et outils différents.

## À retenir

- Sentinel applique des règles entre plan et apply.
- Trois niveaux : consultatif, souple, strict.
