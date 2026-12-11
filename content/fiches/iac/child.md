---
mot: CHILD
titre: Module enfant
niveau: 2
voir_aussi: [ROOT, COMPOSER, INPUT]
docs:
  - titre: Documentation de Terraform – Les modules
    url: https://developer.hashicorp.com/terraform/language/modules
defis:
  - affirmation: "Un module enfant peut lire les variables du module parent directement."
    reponse: faux
    explication: "Il ne voit que ses entrées."
    phrase: "Croire qu'il hérite des variables du parent : il faut les passer une à une."
  - affirmation: "Un module enfant ne renvoie que ce qu'il déclare en sortie."
    reponse: vrai
    explication: "Le reste est caché."
    phrase: "Il ne renvoie que ses sorties."
---

## Définition

Un module **enfant** est appelé par un bloc `module` depuis un autre module. Il est **isolé** : il ne reçoit que les variables qu'on lui passe et ne renvoie que ses `output`.

## Analogie

Un sous-traitant : il reçoit un cahier des charges et livre un résultat, sans accès au reste.

## En pratique

```hcl
module "base" {
  source   = "./modules/base"
  taille   = "db.t3.micro"
  sous_res = module.reseau.subnet_ids
}
```

## Pièges courants

- Croire qu'il hérite des variables du parent : il faut les passer une à une.
- Oublier une sortie : le parent ne peut pas lire la valeur.

## À retenir

- Un module enfant ne voit que ses entrées.
- Il ne renvoie que ses sorties.
