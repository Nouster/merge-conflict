---
mot: REMOVED
titre: Bloc removed
niveau: 2
voir_aussi: [MOVED, STATE, DESTROY]
docs:
  - titre: Documentation de Terraform – Retirer une ressource
    url: https://developer.hashicorp.com/terraform/language/resources/syntax#removing-resources
defis:
  - affirmation: "Supprimer un bloc resource du code laisse la ressource tranquille."
    reponse: faux
    explication: "Terraform la détruit."
    phrase: "Effacer le bloc resource sans `removed` : la ressource est détruite au prochain apply."
  - affirmation: "Avec `destroy = false`, la ressource reste chez le fournisseur."
    reponse: vrai
    explication: "Seul l'état l'oublie."
    phrase: "`destroy = false` la laisse exister."
---

## Définition

Le bloc **removed** retire une ressource de l'**état** sans forcément la **détruire**. Avec `destroy = false`, Terraform l'oublie simplement : elle continue d'exister, gérée ailleurs ou à la main.

## Analogie

Rendre les clés d'un appartement sans le démolir.

## En pratique

```hcl
removed {
  from = aws_s3_bucket.archives

  lifecycle {
    destroy = false
  }
}
```

## Pièges courants

- Effacer le bloc resource sans `removed` : la ressource est détruite au prochain apply.
- Oublier qui gère la ressource ensuite : elle devient orpheline.

## À retenir

- removed retire une ressource de l'état.
- `destroy = false` la laisse exister.
