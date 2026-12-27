---
mot: URL
titre: URL de connexion
niveau: 3
voir_aussi: [DSN, CONNECT, DRIVER]
docs:
  - titre: Documentation PostgreSQL – Paramètres de connexion (libpq)
    url: https://www.postgresql.org/docs/current/libpq-connect.html
defis:
  - affirmation: "Il est sans risque d'écrire le mot de passe directement dans l'URL commitée dans le dépôt."
    reponse: faux
    explication: "Le secret se retrouve dans l'historique du dépôt ; il faut une variable d'environnement."
    phrase: "Écrire le mot de passe dans l'URL commitée dans le dépôt."
  - affirmation: "Une URL de connexion regroupe le type de base, l'hôte, le port et le nom de la base."
    reponse: vrai
    explication: "Une seule chaîne suffit à décrire la connexion."
    phrase: "Une URL = type + hôte + port + base."
---

## Définition

Une **URL de connexion** (`postgres://utilisateur@hôte:port/base`) décrit en une seule chaîne comment joindre une base. Elle est souvent lue depuis une variable d'environnement.

## Analogie

Une adresse complète sur une enveloppe : pays, ville, rue, nom du destinataire. L'analogie s'arrête là : une adresse n'a pas de mot de passe, une URL de connexion peut en avoir un.

## En pratique

```text
DATABASE_URL=postgres://app@db:5432/shop
```

## Pièges courants

- Écrire le mot de passe dans l'URL commitée dans le dépôt.
- Oublier d'encoder les caractères spéciaux du mot de passe : @ devient %40.

## À retenir

- Une URL = type + hôte + port + base.
- Secrets dans une variable d'environnement.
- Encoder les caractères spéciaux.
