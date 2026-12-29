---
mot: SELDON
titre: "Seldon"
niveau: 3
voir_aussi: [KSERVE, SERVE, DEPLOY]
docs:
  - titre: "Seldon Core 2 – documentation"
    url: https://docs.seldon.ai/seldon-core-2
defis:
  - affirmation: "Seldon Core sert des modèles sur Kubernetes à partir de ressources déclaratives."
    reponse: vrai
    explication: "On décrit le modèle en YAML."
    phrase: "Le modèle est décrit par une ressource Kubernetes, puis servi par la plateforme."
  - affirmation: "Seldon entraîne les modèles à la place des data scientists."
    reponse: faux
    explication: "Il sert à les déployer."
    phrase: "Le prendre pour un outil d'entraînement : il sert des modèles déjà entraînés, produisez l'artefact en amont."
---

## Définition

**Seldon** est **une plateforme de mise en service de modèles sur Kubernetes**. Le modèle est décrit par une ressource Kubernetes, puis servi par la plateforme.

## Analogie

Une régie : vous fournissez le spectacle, elle gère la scène et le public.

## En pratique

```python
modele = {
    "apiVersion": "mlops.seldon.io/v1alpha1",
    "kind": "Model",                         # ressource déclarative
    "metadata": {"name": "scorer"},
    "spec": {"storageUri": "gs://bucket/scorer",
             "requirements": ["sklearn"]},
}
```

## Pièges courants

- Le prendre pour un outil d'entraînement : il sert des modèles déjà entraînés, produisez l'artefact en amont.
- Mélanger les versions 1 et 2 : leurs ressources diffèrent, suivez la documentation de la vôtre.

## À retenir

- Service de modèles sur Kubernetes.
- Configuration déclarative.
