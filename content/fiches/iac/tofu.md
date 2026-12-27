---
mot: TOFU
titre: "La commande tofu"
niveau: 1
voir_aussi: [OPENTOFU, TERRAFORM, PLAN]
docs:
  - titre: "OpenTofu – Commandes"
    url: https://opentofu.org/docs/cli/commands/
defis:
  - affirmation: "`tofu` impose de réécrire tous les fichiers `.tf`."
    reponse: faux
    explication: "Il lit les mêmes fichiers dans la plupart des cas."
    phrase: "Croire qu'il faut tout réécrire : les fichiers `.tf` sont repris."
  - affirmation: "`tofu plan` montre les changements prévus."
    reponse: vrai
    explication: "La sous-commande joue le même rôle qu'avec Terraform."
    phrase: "`tofu` reprend les mêmes sous-commandes."
---

## Définition

**tofu** est la **commande d'OpenTofu**. On l'emploie là où l'on tapait `terraform`.

## Analogie

Changer de marque de voiture en gardant les pédales aux mêmes places.

## En pratique

```bash
tofu init
tofu plan # comme avec terraform
```

## Pièges courants

- Croire qu'il faut tout réécrire : les fichiers `.tf` sont repris.
- Alterner `tofu` et `terraform` sur le même état sans précaution.

## À retenir

- `tofu` reprend les mêmes sous-commandes.
- Mêmes sous-commandes de base.
