---
mot: KSERVE
titre: "KServe"
niveau: 3
voir_aussi: [SERVE, DEPLOY, ROLLOUT]
docs:
  - titre: "KServe – documentation"
    url: https://kserve.github.io/website/
defis:
  - affirmation: "KServe a besoin d'un cluster Kubernetes pour fonctionner."
    reponse: vrai
    explication: "C'est une extension de Kubernetes."
    phrase: "KServe s'appuie sur Kubernetes."
  - affirmation: "La mise à l'échelle à zéro est sans effet sur la latence."
    reponse: faux
    explication: "La première requête attend le démarrage du modèle."
    phrase: "Activer la mise à l'échelle à zéro sans mesurer le démarrage à froid : garder un réplica si la latence compte."
---

## Définition

**KServe** est une plateforme **qui sert des modèles sur Kubernetes à partir d'une ressource déclarative**, l'`InferenceService`. Elle prend en charge la mise à l'échelle, le routage et le trafic canari.

## Analogie

Une régie de théâtre : on fournit le spectacle, elle gère les salles, les entrées et l'affluence.

## En pratique

```python
# Manifeste d'un InferenceService, construit en Python
service = {
    "apiVersion": "serving.kserve.io/v1beta1",
    "kind": "InferenceService",
    "metadata": {"name": "scoring"},
    "spec": {"predictor": {
        "canaryTrafficPercent": 10,  # 10 % vers la nouvelle version
        "model": {"modelFormat": {"name": "sklearn"},
                  "storageUri": "s3://modeles/scoring/v2"}}},
}
print(service["kind"])
```

## Pièges courants

- Charger les fichiers du modèle dans l'image à la main : déclarer leur emplacement avec `storageUri`.
- Activer la mise à l'échelle à zéro sans mesurer le démarrage à froid : garder un réplica si la latence compte.

## À retenir

- Une ressource `InferenceService` décrit le service.
- Le trafic canari se règle en pourcentage.
- KServe s'appuie sur Kubernetes.
