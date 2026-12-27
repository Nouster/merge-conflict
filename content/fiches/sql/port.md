---
mot: PORT
titre: PORT
niveau: 1
voir_aussi: ["CONNECTION", "SERVER", "HOST"]
docs:
  - titre: "Documentation PostgreSQL – Connexions"
    url: https://www.postgresql.org/docs/current/runtime-config-connection.html
defis:
  - affirmation: "Le port 5432 désigne une base de données précise."
    reponse: faux
    explication: "5432 est le port par défaut du service PostgreSQL, pas une base."
    phrase: "Confondre le port avec l’adresse IP : l’adresse trouve la machine, le port trouve le service."
  - affirmation: "Un port désigne un service précis sur une machine."
    reponse: vrai
    explication: "Une même machine peut héberger plusieurs services."
    phrase: "Un port = un service."
---

## Définition

Un **port** est un numéro, de 0 à 65535, qui identifie un service sur une machine. PostgreSQL écoute par défaut sur le port 5432 ; MySQL sur le 3306.

## Analogie

Le numéro d’un guichet dans un grand bâtiment : l’adresse est l’immeuble, le guichet est le service.

## En pratique

```text
postgresql://ada@192.168.1.10:5432/boutique
# 5432 : le service PostgreSQL ; MySQL écoute par défaut sur 3306
```

## Pièges courants

- Confondre le port avec l’adresse IP : l’adresse trouve la machine, le port trouve le service.
- Ouvrir le port de la base à tout Internet : il doit rester protégé par pare-feu.

## À retenir

- Un port = un service.
- PostgreSQL : 5432 par défaut.
- Ne pas exposer la base sur Internet.
