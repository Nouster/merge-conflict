---
mot: PAIR
titre: PAIR
niveau: 3
voir_aussi: [REDIS, DICTIONARY, KEYSPACE]
docs:
  - titre: Redis – Documentation
    url: https://redis.io/docs/latest/
defis:
  - affirmation: "Dans Redis, une clé unique désigne une seule valeur."
    reponse: vrai
    explication: "La clé identifie l'entrée ; la valeur est récupérée par cette clé."
    phrase: "La valeur est opaque : on la retrouve par sa clé."
  - affirmation: "Dans Redis, la valeur d'une paire peut être interrogée comme une colonne SQL."
    reponse: faux
    explication: "La base ne lit pas la valeur : on accède à la paire par sa clé uniquement."
    phrase: "La valeur est opaque : on la retrouve par sa clé."
---

## Définition

Une **paire** clé-valeur associe une clé unique à une valeur que la base ne sait pas lire. On la retrouve par sa clé, rapidement. C'est le modèle de Redis, et de DynamoDB.

## Analogie

Un vestiaire : on donne un numéro (la clé), on récupère le manteau (la valeur), sans que le préposé sache ce qu'il y a dans les poches.

## En pratique

```text
-- Redis : une paire clé-valeur
SET panier:42 "3 articles"
GET panier:42
```

## Pièges courants

- Pas de requête sur le contenu de la valeur : il faut la clé, ou un index secondaire.
- Une clé inconnue ne renvoie pas d'erreur, elle renvoie `nil` (vide).

## À retenir

- Une clé unique, une valeur opaque.
- La recherche se fait par clé, pas par contenu.
- Redis et DynamoDB reposent sur ce modèle.
- La valeur est opaque : on la retrouve par sa clé.
