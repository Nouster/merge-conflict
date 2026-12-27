---
mot: HOST
titre: HOST
niveau: 1
voir_aussi: [SERVER, CLIENT, PORT]
docs:
  - titre: Documentation PostgreSQL – Connexion à la base (libpq)
    url: https://www.postgresql.org/docs/current/libpq-connect.html
defis:
  - affirmation: "`localhost` désigne toujours la même machine, quel que soit le conteneur qui le dit."
    reponse: faux
    explication: "Dans un conteneur, localhost désigne le conteneur lui-même, pas la machine hôte ni un autre conteneur."
    phrase: "Mettre `localhost` dans une application qui tourne dans un autre conteneur : la connexion échoue."
  - affirmation: "Il vaut mieux lire les identifiants de connexion depuis l'environnement que les écrire dans le code."
    reponse: vrai
    explication: "Le code est partagé et versionné : le secret doit passer par une variable d'environnement."
    phrase: "Écrire les identifiants dans le code : on les lit depuis l'environnement."
---

## Définition

L'**hôte** (host) est la machine sur laquelle tourne le serveur de base de données : une adresse IP ou un nom DNS. Il s'écrit avec le port dans l'adresse de connexion.

## Analogie

L'adresse d'un bureau : la rue et le numéro (l'hôte), puis l'étage et la porte (le port).

## En pratique

```text
postgresql://utilisateur:motdepasse@localhost:5432/boutique
mysql://utilisateur:motdepasse@db.exemple.fr:3306/boutique
```

## Pièges courants

- Mettre `localhost` dans une application qui tourne dans un autre conteneur : la connexion échoue.
- Écrire les identifiants dans le code : on les lit depuis l'environnement.

## À retenir

- L'hôte désigne la machine du serveur.
- L'hôte et le port vont ensemble.
- Ne jamais versionner les mots de passe.
