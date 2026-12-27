---
mot: DEPLOYMENT
titre: "Mise en service"
niveau: 1
voir_aussi: []
docs:
  - titre: "GitHub Docs – Mise en service"
    url: https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments
defis:
  - affirmation: "Une mise en service doit pouvoir être annulée."
    reponse: vrai
    explication: "Elle doit être répétable et réversible."
    phrase: "Installer une version."
  - affirmation: "Déployer et ouvrir aux utilisateurs sont toujours la même chose."
    reponse: faux
    explication: "Sans retour arrière prévu, chaque erreur dure."
    phrase: "Déploiement et release ne sont pas la même chose : une version déployée peut rester masquée."
---

## Définition

La **mise en service** installe une nouvelle version pour l'utiliser. Elle doit être répétable et réversible.

## Analogie

Changer une pièce d'une machine qui tourne.

## En pratique

```yaml
jobs:
  deploy:
    environment: production   # cible protégée
    runs-on: ubuntu-latest
    steps:
      - run: ./deploy.sh
```

## Pièges courants

- Déploiement et release ne sont pas la même chose : une version déployée peut rester masquée.
- Sans retour arrière prévu, chaque erreur dure.

## À retenir

- Installer une version.
- Prévoir le retour arrière.
