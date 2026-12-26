---
mot: PASSWORD
titre: PASSWORD
niveau: 1
voir_aussi: [LOGIN, GRANT, USER]
docs:
  - titre: Documentation PostgreSQL – CREATE ROLE
    url: https://www.postgresql.org/docs/current/sql-createrole.html
defis:
  - affirmation: "On peut stocker le mot de passe en clair pour le retrouver facilement."
    reponse: faux
    explication: "Un vol de la table exposerait tous les comptes ; on stocke un hash."
    phrase: "Un mot de passe ne se stocke jamais en clair."
  - affirmation: "On stocke un hash du mot de passe, jamais le mot de passe lui-même."
    reponse: vrai
    explication: "Le hash permet de vérifier sans révéler le secret."
    phrase: "On stocke un hash du mot de passe, jamais le mot de passe lui-même."
---

## Définition

Un **mot de passe** est un secret qui prouve l'identité d'un compte. Dans une base, on ne stocke jamais le mot de passe en clair : on garde une empreinte (hash) qui permet de vérifier la saisie.

## Analogie

Un coffre dont on ne garde que l'empreinte de la clé : on peut vérifier qu'une clé est la bonne, sans avoir la clé elle-même dans le tiroir.

## En pratique

```text
CREATE ROLE ada LOGIN PASSWORD 'un-secret-long';
```

## Pièges courants

- Écrire le mot de passe en clair dans le code ou un fichier versionné.
- Utiliser un hash rapide, comme MD5, sans sel : un hash adapté (bcrypt, argon2) est recommandé.

## À retenir

- Un mot de passe ne se stocke jamais en clair.
- On stocke un hash du mot de passe, jamais le mot de passe lui-même.
- Un hash adapté (bcrypt, argon2) est recommandé.
