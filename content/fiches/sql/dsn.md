---
mot: DSN
titre: Chaîne de connexion (DSN)
niveau: 3
voir_aussi: [URL, CONNECT, DRIVER]
docs:
  - titre: Documentation PostgreSQL – Paramètres de connexion (libpq)
    url: https://www.postgresql.org/docs/current/libpq-connect.html
defis:
  - affirmation: "Il est sans risque de mettre le mot de passe directement dans le DSN commité dans Git."
    reponse: faux
    explication: "Le secret se retrouve dans l'historique du dépôt ; mieux vaut une variable d'environnement."
    phrase: "Mettre le mot de passe en clair dans le DSN commité dans Git : utiliser une variable d'environnement ou un coffre."
  - affirmation: "Un DSN décrit où se trouve la base et comment s'y connecter."
    reponse: vrai
    explication: "Il regroupe le type, l'hôte, le port, la base et l'utilisateur."
    phrase: "Un DSN décrit où et comment se connecter."
---

## Définition

Un **DSN** (Data Source Name) est une **chaîne de connexion** qui regroupe ce qu'il faut pour joindre une base : type, hôte, port, nom de la base et utilisateur. Le pilote s'en sert sans que le code ait à détailler chaque paramètre.

## Analogie

Une adresse postale complète : pays, ville, rue, numéro, destinataire. Il manque une seule partie, et le courrier n'arrive pas.

## En pratique

```text
DATABASE_URL=postgres://app@db:5432/shop
```

## Pièges courants

- Mettre le mot de passe en clair dans le DSN commité dans Git : utiliser une variable d'environnement ou un coffre.
- Écrire un DSN incomplet, sans port ni base : le pilote prend alors des valeurs par défaut qui ne sont pas forcément les vôtres.

## À retenir

- Un DSN décrit où et comment se connecter.
- Garder les secrets hors du code.
- Une chaîne par environnement.
