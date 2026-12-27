---
mot: "DEPLOYMENT"
titre: "Déploiement"
niveau: 2
voir_aussi: [ENV, CANARY]
docs:
  - titre: "Documentation GitHub – Déploiement"
    url: https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments
defis:
  - affirmation: "Créer une release déploie toujours le code."
    reponse: faux
    explication: "Il faut un déploiement."
    phrase: "Déployer à la main sans trace."
  - affirmation: "Un accord peut être exigé avant."
    reponse: vrai
    explication: "Il vise un environnement."
    phrase: "Il vise un environnement."
---

## Définition

Un **deployment** est la **mise en ligne** d'une version dans un environnement.

## Analogie

L'installation du décor sur scène.

## En pratique

```bash
gh api repos/ada/projet/deployments
```

## Pièges courants

- Déployer à la main sans trace.
- Confondre release et mise en ligne.

## À retenir

- Il vise un environnement.
- La forge en garde l'historique.
