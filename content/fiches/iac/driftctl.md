---
mot: DRIFTCTL
titre: driftctl
niveau: 3
voir_aussi: []
docs:
- titre: Documentation driftctl
  url: https://github.com/snyk/driftctl
defis:
- affirmation: driftctl signale des ressources cloud que Terraform ne gère pas.
  reponse: vrai
  explication: Il repère les ressources hors code.
  phrase: Il repère les ressources hors code
- affirmation: La commande terraform plan liste toutes les ressources créées à la main.
  reponse: faux
  explication: Il ne voit pas les ressources jamais déclarées.
  phrase: 'Croire que terraform plan suffit : il ne voit pas les ressources jamais déclarées.'
---

## Définition

driftctl **compare les ressources réelles d'un compte cloud à l'état Terraform**. Il révèle ce qui a été créé ou modifié hors du code.

## Analogie

Un inventaire du grenier comparé à la liste officielle.

## En pratique

```bash
# analyser à partir d'un état local
driftctl scan --from tfstate://terraform.tfstate
# code de retour non nul si écart
```

## Pièges courants

- Croire que terraform plan suffit : il ne voit pas les ressources jamais déclarées.
- L'adopter pour un nouveau projet : l'outil n'est plus développé, en maintenance seulement.

## À retenir

- Il repère les ressources hors code
- Vérifier l'état du projet avant de l'adopter
