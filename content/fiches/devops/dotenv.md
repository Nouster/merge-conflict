---
mot: DOTENV
titre: "Fichier .env"
niveau: 3
voir_aussi: [STATEFUL, EPHEMERAL, PREFIX]
docs:
  - titre: "Docker Docs – Fichier .env"
    url: https://docs.docker.com/compose/how-tos/startup-order/
defis:
  - affirmation: "Un fichier .env reste hors de Git."
    reponse: vrai
    explication: "Un fichier **.env** range des variables en lignes `CLE=valeur` chargées au démarrage."
    phrase: "Variables locales."
  - affirmation: "Un fichier .env chiffre ses valeurs."
    reponse: faux
    explication: "Le committer publie les secrets."
    phrase: "Ce fichier n'est pas chiffré : ses secrets sont en clair."
---

## Définition

Un fichier **.env** range des variables en lignes `CLE=valeur` chargées au démarrage.

## Analogie

Le pense-bête à côté du poste.

## En pratique

```ini
DATABASE_URL=postgres://localhost/shop
LOG_LEVEL=debug
```

## Pièges courants

- Ce fichier n'est pas chiffré : ses secrets sont en clair.
- Le committer publie les secrets.

## À retenir

- Variables locales.
- Hors de Git.
