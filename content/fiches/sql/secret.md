---
mot: SECRET
titre: SECRET
niveau: 2
voir_aussi: [PASSWORD, ENCRYPTION, MASK]
docs:
  - titre: Documentation PostgreSQL – Authentification par mot de passe
    url: https://www.postgresql.org/docs/current/auth-password.html
defis:
  - affirmation: "Un mot de passe peut être écrit dans le code s'il est supprimé ensuite."
    reponse: faux
    explication: "Il reste dans l'historique du dépôt, même après suppression."
    phrase: "Committer un mot de passe dans le dépôt : il reste dans l'historique git même après suppression."
  - affirmation: "Un secret ne va jamais dans le code."
    reponse: vrai
    explication: "On le lit depuis l'environnement ou un coffre dédié."
    phrase: "Un secret ne va jamais dans le code."
---

## Définition

Un **secret** est une valeur confidentielle, comme un mot de passe ou une clé d'accès, qui ne doit jamais apparaître dans le code ni dans le dépôt. On le confie à l'environnement ou à un coffre dédié, et la base ne stocke en général que l'empreinte d'un mot de passe.

## Analogie

Une clé de maison : on ne la laisse pas écrite sur le paillasson.

## En pratique

```text
# Mauvais : mot de passe écrit dans le code
connexion = "postgres://admin:motdepasse@serveur/base"
# Mieux : lu depuis l'environnement
connexion = os.environ["DATABASE_URL"]
```

## Pièges courants

- Committer un mot de passe dans le dépôt : il reste dans l'historique git même après suppression.
- Stocker un mot de passe en clair dans une table : on attend un hachage.

## À retenir

- Un secret ne va jamais dans le code.
- Lire les secrets depuis l'environnement.
