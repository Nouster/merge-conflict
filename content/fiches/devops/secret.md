---
mot: SECRET
titre: Secret
niveau: 3
voir_aussi: [VARIABLE, ENVIRONNEMENT, KUBERNETES]
docs:
  - titre: GitHub Docs – Using secrets in GitHub Actions
    url: https://docs.github.com/en/actions/security-guides/using-secrets-in-github-actions
  - titre: Documentation Kubernetes – Secrets
    url: https://kubernetes.io/docs/concepts/configuration/secret/
defis:
  - affirmation: "Un secret commité, même un instant, doit être changé."
    reponse: vrai
    explication: "Il reste dans l'historique."
    phrase: "Committer un secret, même un instant : il reste dans l'historique et doit être changé."
  - affirmation: "On peut partager le même secret entre tous les environnements."
    reponse: faux
    explication: "Chaque environnement a les siens."
    phrase: "Partager le même secret entre tous les environnements."
---

## Définition

Un **secret** est une valeur sensible : mot de passe, clé d'API, jeton, certificat. Il ne doit **jamais** être écrit dans le code ni dans Git. On le stocke dans un coffre (secrets GitHub, Kubernetes, Vault) et on l'injecte au dernier moment, comme variable d'environnement ou fichier. GitHub masque les secrets dans les journaux.

## Analogie

La combinaison d'un coffre-fort : on ne l'écrit pas sur un post-it collé au coffre, on la confie à qui en a besoin, au moment où il en a besoin.

## En pratique

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - run: ./deployer.sh
        env:
          DB_PASSWORD: ${{ secrets.DB_PASSWORD }}    # masqué dans les journaux
```

## Pièges courants

- Committer un secret, même un instant : il reste dans l'historique et doit être changé.
- Afficher un secret dans les logs pour déboguer.
- Partager le même secret entre tous les environnements.

## À retenir

- Jamais dans le code ni dans Git.
- Stocké dans un coffre, injecté au dernier moment.
- Un secret exposé se change immédiatement.
