---
mot: OVERLAY
titre: Overlay
niveau: 3
voir_aussi: [DOSSIER, STAGING, SURCHARGER]
docs:
  - titre: Documentation de Kustomize – Bases et overlays
    url: https://kubectl.docs.kubernetes.io/references/kustomize/glossary/#overlay
defis:
  - affirmation: "Un overlay est une copie complète de la configuration."
    reponse: faux
    explication: "Il ne décrit que les différences."
    phrase: "Mettre trop de choses dans l'overlay : la base ne sert plus à rien."
  - affirmation: "Un overlay de production peut juste changer le nombre de réplicas."
    reponse: vrai
    explication: "Le reste vient de la base."
    phrase: "Un overlay par environnement."
---

## Définition

Un **overlay** est une **couche** qui modifie une configuration de **base** sans la copier. Avec Kustomize, chaque environnement a son overlay qui ne décrit que ce qui change : nombre de réplicas, ressources, noms.

## Analogie

Un calque posé sur un plan : on y dessine seulement les modifications.

## En pratique

```yaml
# overlays/prod/kustomization.yaml
resources:
  - ../../base
patches:
  - path: replicas.yaml
namePrefix: prod-
```

## Pièges courants

- Mettre trop de choses dans l'overlay : la base ne sert plus à rien.
- Modifier la base pour un seul environnement.

## À retenir

- Un overlay ne décrit que les différences avec la base.
- Un overlay par environnement.
