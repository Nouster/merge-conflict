---
mot: PHOENIX
titre: Serveur phénix
niveau: 3
voir_aussi: [REMPLACER, SNOWFLAKE, DERIVE]
docs:
  - titre: Martin Fowler – PhoenixServer
    url: https://martinfowler.com/bliki/PhoenixServer.html
defis:
  - affirmation: "Un serveur phénix est un serveur qui ne tombe jamais en panne."
    reponse: faux
    explication: "Il est recréé régulièrement."
    phrase: "Le mettre en place pour des serveurs qui gardent des données sur leur disque."
  - affirmation: "Recréer régulièrement un serveur prouve qu'on sait le reconstruire."
    reponse: vrai
    explication: "Pas de mauvaise surprise le jour J."
    phrase: "Chaque reconstruction prouve que le code est complet."
---

## Définition

Un **serveur phénix** est **détruit et reconstruit** régulièrement depuis le code, comme l'oiseau qui renaît de ses cendres. Il n'a pas le temps d'accumuler de la dérive, et chaque reconstruction prouve que le code est complet.

## Analogie

Repeindre une pièce de zéro chaque année plutôt que retoucher les éraflures.

## En pratique

```bash
# Recréer chaque nuit les machines d'un groupe
terraform apply -replace='aws_instance.web["a"]' -replace='aws_instance.web["b"]' -auto-approve
```

## Pièges courants

- Le mettre en place pour des serveurs qui gardent des données sur leur disque.
- Ne recréer que rarement : la dérive revient entre deux reconstructions.

## À retenir

- Un phénix est recréé régulièrement depuis le code.
- Chaque reconstruction prouve que le code est complet.
