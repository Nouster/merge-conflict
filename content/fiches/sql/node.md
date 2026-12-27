---
mot: NODE
titre: NODE
niveau: 3
voir_aussi: ["CLUSTER", "SHARD", "PRIMARY"]
docs:
  - titre: "Documentation PostgreSQL – Haute disponibilité"
    url: https://www.postgresql.org/docs/current/high-availability.html
defis:
  - affirmation: "Ajouter des nœuds accélère toujours toutes les écritures."
    reponse: faux
    explication: "Sans répartition des données, toutes les écritures passent encore par le même nœud."
    phrase: "Ajouter des nœuds n'accélère pas toutes les écritures."
  - affirmation: "Un nœud est une machine qui participe au cluster."
    reponse: vrai
    explication: "Un cluster rassemble plusieurs nœuds pour survivre à une panne."
    phrase: "Un nœud est une machine qui participe au cluster."
---

## Définition

Un **nœud** est une **machine (ou un processus) qui participe à un cluster**. Plusieurs nœuds permettent de survivre à la panne de l'un d'eux.

## Analogie

Les membres d'une équipe : si l'un est malade, les autres continuent le travail.

## En pratique

```text
# cluster de 3 machines
node1  (primaire)
node2  (réplica)
node3  (réplica)
```

## Pièges courants

- Compter sur un seul nœud pour la haute disponibilité : c'est un point de panne unique.
- Croire que plus de nœuds suffit : sans répartition des données, une écriture reste sur un seul nœud.

## À retenir

- Ajouter des nœuds n'accélère pas toutes les écritures.
- Un nœud est une machine qui participe au cluster.
- Un nœud = une machine du cluster.
- Plusieurs nœuds protègent contre une panne.
