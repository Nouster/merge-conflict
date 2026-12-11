---
mot: TAINT
titre: Taint
niveau: 3
voir_aussi: [APPLY, PLAN, STATE]
docs:
  - titre: Terraform – La commande taint
    url: https://developer.hashicorp.com/terraform/cli/commands/taint
defis:
  - affirmation: "`terraform taint` détruit la ressource sur-le-champ."
    reponse: faux
    explication: "Il la marque seulement : la recréation a lieu au prochain `apply`."
    phrase: "Force la recréation d'une ressource."
  - affirmation: "`apply -replace=…` est préféré à `taint`."
    reponse: vrai
    explication: "On voit l'effet dans le plan avant d'agir."
    phrase: "Préférer `apply -replace=…`."
---

## Définition

**`taint`** marque une ressource comme **« souillée »** : au prochain `apply`, Terraform la **détruit puis la recrée**. Utile pour forcer une recréation, mais on préfère aujourd'hui `apply -replace=…`, visible dans le plan.

## Analogie

Mettre une étiquette « à jeter » sur un meuble : il sera remplacé au prochain passage du livreur.

## En pratique

```bash
terraform taint aws_instance.web
terraform apply -replace=aws_instance.web
```

## Pièges courants

- Utiliser `taint` sur une base de données : elle est détruite puis recréée, données comprises.
- Oublier que `taint` modifie l'état tout de suite : `-replace` ne le fait qu'au moment de l'apply.

## À retenir

- Force la recréation d'une ressource.
- Préférer `apply -replace=…`.
- Détruit puis recrée : attention aux données.
