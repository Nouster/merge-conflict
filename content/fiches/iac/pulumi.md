---
mot: PULUMI
titre: Pulumi
niveau: 1
voir_aussi: [TERRAFORM, DECLARATIF, CROSSPLANE]
docs:
  - titre: Documentation de Pulumi
    url: https://www.pulumi.com/docs/
defis:
  - affirmation: "Pulumi exécute les commandes une par une, comme un script."
    reponse: faux
    explication: "Il calcule un état voulu, comme Terraform."
    phrase: "Croire qu'écrire en Python rend le code impératif : le résultat reste déclaratif."
  - affirmation: "Avec Pulumi, on écrit l'infrastructure en TypeScript, Python ou Go."
    reponse: vrai
    explication: "Des langages généralistes."
    phrase: "Il calcule les changements comme Terraform."
---

## Définition

**Pulumi** est un outil d'infrastructure as code où l'on écrit dans un **langage généraliste** (TypeScript, Python, Go, C#) au lieu de HCL. Le programme décrit un état voulu, et Pulumi calcule les changements comme Terraform.

## Analogie

Écrire la même recette en français ou en anglais : le plat est le même.

## En pratique

```bash
pulumi new aws-typescript
pulumi preview
pulumi up
```

## Pièges courants

- Croire qu'écrire en Python rend le code impératif : le résultat reste déclaratif.
- Mettre de la logique compliquée partout : la lisibilité en souffre.

## À retenir

- Pulumi décrit l'infrastructure dans un langage généraliste.
- Il calcule les changements comme Terraform.
