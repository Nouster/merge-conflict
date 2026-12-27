---
mot: CYCLE
titre: "Cycle de dépendances"
niveau: 3
voir_aussi: [DEPENDSON, GRAPH]
docs:
  - titre: "Terraform – Graphe de dépendances"
    url: https://developer.hashicorp.com/terraform/internals/graph
defis:
  - affirmation: "Ajouter `depends_on` des deux côtés résout un cycle."
    reponse: faux
    explication: "Cela renforce la boucle au lieu de la casser."
    phrase: "Ajouter depends_on pour corriger un cycle : il faut au contraire retirer un lien."
  - affirmation: "Terraform ne peut pas ordonner des ressources qui dépendent les unes des autres en rond."
    reponse: vrai
    explication: "Aucune ne peut être créée la première."
    phrase: "Un cycle bloque le plan : il faut casser la boucle."
---

## Définition

Un **cycle** survient quand des ressources **dépendent les unes des autres en rond**. Terraform ne sait plus laquelle créer en premier et **refuse** le plan.

## Analogie

Deux personnes devant une porte, chacune attendant que l'autre passe.

## En pratique

```hcl
resource "aws_security_group" "a" {
  ingress {
    from_port = 80
    to_port   = 80
    protocol  = "tcp"
    security_groups = [aws_security_group.b.id] # b cite a : cycle
  }
}
```

## Pièges courants

- Ajouter depends_on pour corriger un cycle : il faut au contraire retirer un lien.
- Croire à un bug de Terraform : ce sont des références croisées dans le code.

## À retenir

- Un cycle bloque le plan : il faut casser la boucle.
- On casse la boucle, par exemple avec des règles séparées.
