---
mot: PLAN
titre: PLAN
niveau: 1
voir_aussi: []
docs:
- titre: developer.hashicorp.com
  url: https://developer.hashicorp.com/terraform/cli/commands/plan
defis:
- affirmation: Aperçu avant action.
  reponse: vrai
  explication: Le plan montre ce qui sera créé, modifié ou détruit avant d'agir.
  phrase: Aperçu avant action.
- affirmation: 'Bonne idée : appliquer sans lire.'
  reponse: faux
  explication: Une ligne « destroy » passe inaperçue.
  phrase: 'Appliquer sans lire : une ligne « destroy » passe inaperçue.'
---

## Définition

Le **plan** montre ce qui sera créé, modifié ou détruit avant d'agir. Rien ne change tant qu'on n'applique pas.

## Analogie

Le devis avant les travaux.

## En pratique

```bash
terraform plan -out=tfplan # aperçu
terraform apply tfplan
```

## Pièges courants

- Appliquer sans lire : une ligne « destroy » passe inaperçue.
- Appliquer un ancien plan : il faut le recalculer si l'état a changé.

## À retenir

- Aperçu avant action.
- Relire les suppressions.
