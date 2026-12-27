---
mot: FMT
titre: "terraform fmt"
niveau: 1
voir_aussi: [FORMAT, VALIDATE, TFLINT]
docs:
  - titre: "Terraform – Commande fmt"
    url: https://developer.hashicorp.com/terraform/cli/commands/fmt
defis:
  - affirmation: "`terraform fmt` vérifie que les ressources sont valides."
    reponse: faux
    explication: "Il ne s'occupe que de la présentation ; `validate` vérifie la configuration."
    phrase: "Confondre `fmt` et `validate` : l'un range, l'autre vérifie."
  - affirmation: "`terraform fmt -check` signale les fichiers mal présentés sans les modifier."
    reponse: vrai
    explication: "Il renvoie un code d'erreur, utile en intégration continue."
    phrase: "`-check` contrôle sans réécrire."
---

## Définition

**terraform fmt** **réécrit les fichiers** au style canonique. Toute l'équipe a ainsi la même présentation.

## Analogie

Un correcteur de mise en page : il aligne, sans changer le sens.

## En pratique

```bash
terraform fmt -recursive # réécrit aussi les sous-dossiers
```

## Pièges courants

- Confondre `fmt` et `validate` : l'un range, l'autre vérifie.
- Oublier `-recursive` avec des sous-dossiers.

## À retenir

- `-check` contrôle sans réécrire.
- `-check` en CI.
