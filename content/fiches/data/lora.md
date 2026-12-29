---
mot: LORA
titre: LoRA (adaptation de rang faible)
niveau: 3
voir_aussi: [PEFT, SFT, UNFREEZE]
docs:
  - titre: LoRA – article d'origine
    url: https://arxiv.org/abs/2106.09685
defis:
  - affirmation: "LoRA laisse les poids d'origine gelés pendant l'entraînement."
    reponse: vrai
    explication: "Seuls les adaptateurs apprennent."
    phrase: "Le modèle de base est gelé, seules les petites matrices apprennent."
  - affirmation: "Un adaptateur LoRA fonctionne sur n'importe quel modèle de base."
    reponse: faux
    explication: "Il dépend de sa base."
    phrase: "Charger un adaptateur sur une autre base : les résultats sont incohérents, versionner la base avec lui."
---

## Définition

LoRA est une méthode de réglage fin qui **ajoute au modèle gelé de petites matrices de rang faible**, seules entraînées. L'adaptateur est léger et s'échange facilement.

## Analogie

Des notes collées en marge d'un manuel, sans réimprimer le livre.

## En pratique

```python
import numpy as np

W = np.zeros((1000, 1000))            # poids gelés
r = 8
B = np.zeros((1000, r))               # entraînables
A = np.random.default_rng(0).normal(size=(r, 1000))
W_effectif = W + B @ A                # correction de rang <= 8
print(W.size, A.size + B.size)        # 1000000 16000
```

## Pièges courants

- Charger un adaptateur sur une autre base : les résultats sont incohérents, versionner la base avec lui.
- Choisir un rang énorme par défaut : le coût monte sans gain garanti, commencer petit et mesurer.

## À retenir

- Le modèle de base est gelé, seules les petites matrices apprennent.
- Un adaptateur par tâche, une seule base.
