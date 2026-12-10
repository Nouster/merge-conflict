---
mot: MOVED
titre: Bloc moved
niveau: 2
voir_aussi: [STATE, RECREER, REMOVED]
docs:
  - titre: Documentation de Terraform – Refactoring avec moved
    url: https://developer.hashicorp.com/terraform/language/modules/develop/refactoring
defis:
  - affirmation: "Renommer une ressource dans le code la renomme chez le fournisseur."
    reponse: faux
    explication: "Sans moved, Terraform la recrée."
    phrase: "Renommer sans `moved` : le plan annonce une destruction et une création."
  - affirmation: "moved fonctionne aussi pour déplacer une ressource dans un module."
    reponse: vrai
    explication: "Pas seulement renommer."
    phrase: "Il évite de détruire et recréer."
---

## Définition

Le bloc **moved** dit à Terraform qu'une ressource a **changé d'adresse** dans le code (renommée, passée dans un module). Il met l'état à jour au lieu de **détruire puis recréer** la ressource.

## Analogie

Une lettre de changement d'adresse à La Poste : le courrier suit, rien n'est perdu.

## En pratique

```hcl
moved {
  from = aws_instance.serveur
  to   = aws_instance.web
}
```

## Pièges courants

- Renommer sans `moved` : le plan annonce une destruction et une création.
- Supprimer le bloc trop tôt : les collègues qui n'ont pas encore appliqué recréent la ressource.

## À retenir

- moved met l'état à jour après un renommage.
- Il évite de détruire et recréer.
