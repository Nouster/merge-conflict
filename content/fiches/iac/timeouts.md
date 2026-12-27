---
mot: TIMEOUTS
titre: Bloc timeouts
niveau: 3
voir_aussi: [RESOURCE, APPLY, PROVIDER, LIFECYCLE]
docs:
  - titre: Documentation Terraform – Blocs resource
    url: https://developer.hashicorp.com/terraform/language/resources/syntax
defis:
  - affirmation: "Tous les types de ressources acceptent un bloc `timeouts`."
    reponse: faux
    explication: "Seuls ceux dont le provider le prévoit l'acceptent."
    phrase: "Ajouter `timeouts` partout : seules certaines ressources le prennent en charge."
  - affirmation: "`timeouts` peut allonger l'attente d'une création."
    reponse: vrai
    explication: "On écrit par exemple `create = \"60m\"`."
    phrase: "Une création lente ? Allonger `create`."
---

## Définition

Le bloc **`timeouts`** règle **combien de temps** Terraform attend une opération (création, mise à jour, suppression) avant d'abandonner.

## Analogie

Au restaurant, on prévient qu'on attendra un plat une heure au lieu de dix minutes.

## En pratique

```hcl
resource "aws_db_instance" "db" {
  # ... autres arguments
  timeouts {
    create = "60m"  # création lente
    delete = "30m"
  }
}
```

## Pièges courants

- Ajouter `timeouts` partout : seules certaines ressources le prennent en charge.
- Croire que cela accélère l'opération : seule la patience change.

## À retenir

- Une création lente ? Allonger `create`.
- Vérifier la documentation de la ressource.
