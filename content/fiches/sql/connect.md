---
mot: CONNECT
titre: CONNECT
niveau: 1
voir_aussi: [CLIENT, LOGIN, DRIVER]
docs:
  - titre: Documentation PostgreSQL – Chaînes de connexion
    url: https://www.postgresql.org/docs/current/libpq-connect.html
defis:
  - affirmation: "Une connexion SQLite demande un serveur qui tourne en permanence."
    reponse: faux
    explication: "SQLite n'a pas de serveur : il suffit d'ouvrir le fichier."
    phrase: "le chemin du fichier, par exemple boutique.db"
  - affirmation: "Le mot de passe ne doit pas être écrit en clair dans le code."
    reponse: vrai
    explication: "Un dépôt Git partagé exposerait le secret à tout le monde."
    phrase: "Écrire le mot de passe dans le code source ou dans un dépôt Git."
---

## Définition

**Se connecter** à une base, c'est ouvrir un lien vers elle : adresse, port, nom de la base et identifiants. Aucune requête n'est possible avant cette étape.

## Analogie

C'est composer un numéro de téléphone avant de parler : sans le bon numéro et le bon code, personne ne répond.

## En pratique

```text
PostgreSQL : postgresql://app:secret@localhost:5432/boutique
SQLite     : le chemin du fichier, par exemple boutique.db
```

## Pièges courants

- Écrire le mot de passe dans le code source ou dans un dépôt Git.
- Ouvrir des connexions sans jamais les fermer : le serveur finit par en manquer.

## À retenir

- Une connexion indique l'adresse, la base et les identifiants.
- Le mot de passe se garde hors du code.
- Fermer les connexions dont on n'a plus besoin.
