---
mot: TRITON
titre: Triton (serveur d'inférence)
niveau: 3
voir_aussi: [SERVE, DEPLOY, INFERENCE]
docs:
  - titre: NVIDIA – Triton Inference Server
    url: https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/index.html
  - titre: Triton – langage de noyaux GPU
    url: https://triton-lang.org/
defis:
  - affirmation: "Triton Inference Server peut servir des modèles de plusieurs frameworks."
    reponse: vrai
    explication: "PyTorch, ONNX, TensorRT et autres."
    phrase: "Un seul serveur, plusieurs formats de modèles."
  - affirmation: "Le langage Triton d'OpenAI et le serveur de NVIDIA sont le même logiciel."
    reponse: faux
    explication: "Ce sont deux projets distincts."
    phrase: "Confondre les deux Triton : l'un sert des modèles, l'autre écrit des noyaux GPU, vérifier le contexte."
---

## Définition

Triton Inference Server est **un serveur de NVIDIA qui expose des modèles par HTTP ou gRPC**, avec regroupement dynamique des requêtes et plusieurs versions par modèle. Un langage de noyaux GPU porte le même nom.

## Analogie

Une cuisine centrale qui regroupe les commandes avant de lancer le four.

## En pratique

```python
from pathlib import PurePosixPath

depot = PurePosixPath("/models")
modele = depot / "fraude"
print(modele / "config.pbtxt")            # configuration
print(modele / "1" / "model.onnx")        # version 1
```

## Pièges courants

- Confondre les deux Triton : l'un sert des modèles, l'autre écrit des noyaux GPU, vérifier le contexte.
- Activer le regroupement avec une longue attente : la latence grimpe, régler le délai selon l'objectif.

## À retenir

- Un seul serveur, plusieurs formats de modèles.
- Le regroupement dynamique améliore le débit.
