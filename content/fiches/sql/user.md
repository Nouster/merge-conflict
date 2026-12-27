---
mot: USER
titre: USER
niveau: 1
voir_aussi: [ADMIN, LOGIN, GRANT]
docs:
  - titre: Documentation PostgreSQL – Rôles et privilèges
    url: https://www.postgresql.org/docs/current/user-manag.html
defis:
  - affirmation: "Une application doit se connecter avec le compte administrateur de la base."
    reponse: faux
    explication: "Un compte limité aux droits nécessaires limite les dégâts en cas de faille."
    phrase: "Donner le compte administrateur à l'application : une faille donne alors tous les droits."
  - affirmation: "SQLite n'a pas de comptes utilisateurs : l'accès au fichier dépend des droits du système."
    reponse: vrai
    explication: "Il n'y a pas de connexion avec un nom et un mot de passe dans SQLite."
    phrase: "Chercher des comptes dans SQLite : il n'en a pas."
---

## Définition

Un **user** (utilisateur) est un **compte** avec lequel on se connecte à la base. Il reçoit des droits : lire, écrire, créer des tables.

## Analogie

Un badge d'accès : il ouvre certaines portes seulement. Le badge du directeur ouvre tout, il ne se prête pas à un stagiaire.

## En pratique

```text
-- PostgreSQL
CREATE USER app WITH PASSWORD 'a-changer';
GRANT SELECT, INSERT ON client TO app;

-- MySQL
CREATE USER 'app'@'%' IDENTIFIED BY 'a-changer';
GRANT SELECT, INSERT ON boutique.* TO 'app'@'%';
```

## Pièges courants

- Donner le compte administrateur à l'application : une faille donne alors tous les droits.
- Chercher des comptes dans SQLite : il n'en a pas.

## À retenir

- Un compte par usage, avec les droits minimaux.
- Ne pas utiliser le compte administrateur.
- La gestion des comptes dépend du SGBD.
