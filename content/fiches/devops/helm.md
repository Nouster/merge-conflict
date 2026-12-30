---
mot: HELM
titre: Helm
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Helm
  url: https://helm.sh/docs/
defis:
- affirmation: Helm permet de revenir à une révision précédente d'une release.
  reponse: vrai
  explication: Le chart et ses values font foi.
  phrase: Le chart et ses values font foi
- affirmation: Helm conserve toujours les retouches faites à la main avec kubectl.
  reponse: faux
  explication: La prochaine mise à jour peut écraser le changement.
  phrase: 'Modifier les ressources à la main : la prochaine mise à jour peut écraser le changement.'
---

## Définition

Helm est **le gestionnaire de paquets de Kubernetes**. Un chart regroupe des manifestes paramétrables qu'on installe, met à jour et annule d'un bloc.

## Analogie

Un meuble en kit avec sa notice et des options au choix.

## En pratique

```bash
helm create demo
helm template demo ./demo   # rendu sans installer
helm upgrade --install web ./demo
helm history web
helm rollback web 1
```

## Pièges courants

- Modifier les ressources à la main : la prochaine mise à jour peut écraser le changement.
- Mettre un mot de passe dans values.yaml commité : il faut un gestionnaire de secrets.

## À retenir

- Le chart et ses values font foi
- Chaque mise à jour crée une révision
