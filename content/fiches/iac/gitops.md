---
mot: GITOPS
titre: GitOps
niveau: 3
voir_aussi: [ARGOCD, FLUXCD, AGENT]
docs:
  - titre: OpenGitOps – Les principes
    url: https://opengitops.dev/
defis:
  - affirmation: "En GitOps, on déploie en lançant des commandes depuis son poste."
    reponse: faux
    explication: "On fusionne dans Git."
    phrase: "Modifier le cluster à la main : le contrôleur écrase le changement au tour suivant."
  - affirmation: "Revenir en arrière en GitOps, c'est annuler un commit."
    reponse: vrai
    explication: "Le contrôleur suit."
    phrase: "Un contrôleur rapproche sans cesse la réalité du dépôt."
---

## Définition

Le **GitOps** fait du **dépôt Git** la seule source de vérité : l'état voulu y est décrit, une fusion déploie, un `git revert` annule. Un **contrôleur** compare en continu le dépôt et la réalité, et rapproche la réalité du dépôt.

## Analogie

Un thermostat : on règle la consigne, l'appareil corrige sans cesse la température.

## En pratique

```bash
# Revenir à la version précédente : on annule le commit, le contrôleur suit
git revert --no-edit HEAD
git push origin main
```

## Pièges courants

- Modifier le cluster à la main : le contrôleur écrase le changement au tour suivant.
- Mettre des secrets en clair dans le dépôt parce que « tout doit être dans Git ».

## À retenir

- Git est la seule source de vérité.
- Un contrôleur rapproche sans cesse la réalité du dépôt.
