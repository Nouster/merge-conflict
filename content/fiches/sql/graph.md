---
mot: GRAPH
titre: Base de données graphe
niveau: 3
voir_aussi: [VIEW, PROCEDURE]
docs:
  - titre: Neo4j – Cypher Manual
    url: https://neo4j.com/docs/cypher-manual/current/
defis:
  - affirmation: "Une base graphe est toujours plus adaptée qu'une base relationnelle."
    reponse: faux
    explication: "Elle excelle sur les liens profonds, pas sur les agrégats ni sur des données sans relations fortes."
    phrase: "Croire qu'un graphe remplace toute base relationnelle : il excelle sur les liens profonds, pas sur les agrégats."
  - affirmation: "Les parcours de liens profonds sont le point fort d'une base graphe."
    reponse: vrai
    explication: "Chaque nœud garde ses arêtes : on suit les relations sans recalculer de jointures."
    phrase: "Efficace pour les parcours de liens profonds."
---

## Définition

Une **base de données graphe** stocke des **nœuds** (entités) reliés par des **arêtes** (relations), chacun pouvant porter des propriétés. Elle suit les liens directement, sans recalculer une jointure à chaque niveau.

## Analogie

Un carnet d'adresses où chaque personne pointe vers ses amis : pour trouver les amis d'amis, on suit les flèches. Limite : le carnet ne sert que si les liens comptent autant que les personnes.

## En pratique

```text
MATCH (a:Personne {nom: 'Ada'})-[:CONNAIT]->(ami)-[:CONNAIT]->(ami_d_ami)
RETURN ami_d_ami.nom;
```

## Pièges courants

- Croire qu'un graphe remplace toute base relationnelle : il excelle sur les liens profonds, pas sur les agrégats.
- Choisir un graphe pour des données sans relations : une table suffit.
- Écrire la requête en SQL : le langage courant d'une base graphe est Cypher (Neo4j).

## À retenir

- Nœuds, arêtes, propriétés.
- Efficace pour les parcours de liens profonds.
- Le langage courant est Cypher (Neo4j).
