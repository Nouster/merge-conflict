---
mot: INSTANCE
titre: INSTANCE
niveau: 1
voir_aussi: [SERVER, DATABASE, HOST]
docs:
  - titre: Documentation PostgreSQL – Fonctionnement du serveur
    url: https://www.postgresql.org/docs/current/runtime.html
defis:
  - affirmation: "Une instance contient une seule base de données."
    reponse: faux
    explication: "Une instance en héberge plusieurs, chacune avec ses tables."
    phrase: "Confondre instance et base : arrêter une instance touche toutes ses bases."
  - affirmation: "Arrêter une instance coupe les connexions en cours."
    reponse: vrai
    explication: "L'instance est le processus qui sert les connexions."
    phrase: "Son arrêt coupe tout ce qu'elle sert."
---

## Définition

Une **instance** est un serveur de base de données **en cours d'exécution**, avec sa mémoire et ses processus. Elle héberge une ou plusieurs bases.

## Analogie

Un immeuble allumé : l'immeuble est l'instance, les appartements sont les bases, et les pièces les tables.

## En pratique

```text
Instance   : un serveur PostgreSQL en cours d'exécution
Base       : boutique (dans l'instance)
Tables     : client, commande (dans la base)
```

## Pièges courants

- Confondre instance et base : arrêter une instance touche toutes ses bases.
- Oublier qu'une même machine peut faire tourner plusieurs instances.

## À retenir

- Une instance = un serveur qui tourne.
- Elle contient des bases.
- Son arrêt coupe tout ce qu'elle sert.
