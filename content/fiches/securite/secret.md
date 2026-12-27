---
mot: SECRET
titre: "Secret"
niveau: 3
voir_aussi: [VAULT, KMS, ROTATION, TOKEN]
docs:
  - titre: "OWASP – Secrets Management"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
defis:
  - affirmation: "Supprimer un secret dans un nouveau commit suffit après une fuite."
    reponse: faux
    explication: "Il reste dans l'historique : il faut le révoquer."
    phrase: "Un secret publié doit être changé."
  - affirmation: "Un secret se stocke hors du code source."
    reponse: vrai
    explication: "Variables protégées ou coffre."
    phrase: "Les secrets restent hors du dépôt."
---

## Définition

Un **secret** est une **information qui donne un accès** : mot de passe, clé d'API, clé privée. Il doit rester **hors du code**, limité au strict nécessaire et **remplaçable**.

## Analogie

La clé de la maison : on ne la scotche pas sur la porte.

## En pratique

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - run: ./deploy.sh
        env:
          API_KEY: ${{ secrets.API_KEY }}   # jamais écrit en clair
```

## Pièges courants

- Committer un fichier `.env`.
- Croire que le base64 chiffre.

## À retenir

- Un secret publié doit être changé.
- Les secrets restent hors du dépôt.
- Hors du code.
