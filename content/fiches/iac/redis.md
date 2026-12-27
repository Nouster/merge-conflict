---
mot: REDIS
titre: "Redis"
niveau: 1
voir_aussi: [AWS, CLOUD, BACKUP]
docs:
  - titre: Fournisseur AWS de Terraform – aws_elasticache_cluster
    url: https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/elasticache_cluster
defis:
  - affirmation: "Un cache Redis conserve toujours ses données après une panne."
    reponse: faux
    explication: "La persistance doit être prévue et n'est pas garantie pour un cache."
    phrase: "Y mettre la seule copie d'une donnée importante."
  - affirmation: "Redis range ses données sous des clés."
    reponse: vrai
    explication: "C'est une base clé-valeur."
    phrase: "Une clé, une valeur."
---

## Définition

**Redis** est une **base clé-valeur en mémoire**, très rapide, utilisée pour le cache, les sessions ou les files.

## Analogie

Les post-it sur le bureau : immédiats à lire, mais pas des archives.

## En pratique

```hcl
resource "aws_elasticache_cluster" "cache" {
  cluster_id      = "cache"
  engine          = "redis"           # base en mémoire
  node_type       = "cache.t3.micro"
  num_cache_nodes = 1
}
```

## Pièges courants

- Y mettre la seule copie d'une donnée importante.
- Oublier une durée d'expiration : le cache se remplit.

## À retenir

- En mémoire, donc rapide.
- Une clé, une valeur.
