---
mot: QUANTIZE
titre: "Quantification"
niveau: 3
voir_aussi: [PRUNING, PEFT, TENSOR]
docs:
  - titre: "Hugging Face – Quantization"
    url: https://huggingface.co/docs/transformers/quantization/overview
  - titre: "llama.cpp – quantize"
    url: https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize
defis:
  - affirmation: "Quantifier réduit la précision des poids pour gagner en mémoire."
    reponse: vrai
    explication: "Les nombres sont codés sur moins de bits."
    phrase: "Les poids sont codés sur moins de bits, pour un modèle plus léger."
  - affirmation: "La quantification n'a jamais d'effet sur la qualité."
    reponse: faux
    explication: "La perte de précision peut la dégrader."
    phrase: "Déployer sans réévaluer : la qualité peut chuter sur certains cas, comparez avant et après."
---

## Définition

**Quantifier** un modèle, c'est **représenter ses nombres avec moins de précision**. Les poids sont codés sur moins de bits, pour un modèle plus léger.

## Analogie

Une photo compressée : plus légère, presque identique, jusqu'au moment où l'on zoome.

## En pratique

```python
import numpy as np

x = np.array([0.0, 0.52, 1.0], dtype=np.float32)
echelle = 0.1
q = np.round(x / echelle).astype(np.int8)  # 8 bits au lieu de 32
print(q, q * echelle)                      # 0.52 devient 0.5
```

## Pièges courants

- Déployer sans réévaluer : la qualité peut chuter sur certains cas, comparez avant et après.
- Attendre toujours une accélération : elle dépend du matériel et des noyaux, mesurez la latence.

## À retenir

- Moins de bits, moins de mémoire.
- Évaluer la perte.
