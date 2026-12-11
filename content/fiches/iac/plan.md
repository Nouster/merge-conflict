---
mot: PLAN
titre: Plan
niveau: 2
voir_aussi: [APPLY, STATE, DERIVE]
docs:
  - titre: Terraform – La commande plan
    url: https://developer.hashicorp.com/terraform/cli/commands/plan
defis:
  - affirmation: "`terraform plan` modifie l'infrastructure."
    reponse: faux
    explication: "Il ne fait que prévisualiser."
    phrase: "Prévisualise sans rien modifier."
  - affirmation: "`-/+` dans un plan signifie que la ressource sera détruite puis recréée."
    reponse: vrai
    explication: "Un signe à ne jamais ignorer."
    phrase: "Ne pas relire le plan : `-/+` signifie que la ressource sera détruite puis recréée."
---

## Définition

Le **plan** compare le code, l'état et la réalité, puis **affiche ce que Terraform ferait** : `+` créer, `~` modifier, `-` supprimer. Il **ne modifie rien** : c'est le moment de relire avant d'agir.

## Analogie

L'aperçu avant impression : on voit ce qui sortira sans gaspiller de papier.

## En pratique

```bash
terraform plan -out=plan.tfplan
terraform apply plan.tfplan
```

## Pièges courants

- Ne pas relire le plan : `-/+` signifie que la ressource sera détruite puis recréée.
- Lancer `plan` sans `-out` puis `apply` plus tard : le résultat peut différer de ce qu'on a relu.

## À retenir

- Prévisualise sans rien modifier.
- `+` créer, `~` modifier, `-` supprimer.
- `-out` fige le plan à appliquer.
