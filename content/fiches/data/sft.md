---
mot: SFT
titre: "SFT (Supervised Fine-Tuning)"
niveau: 3
voir_aussi: [PEFT, TEMPERATURE, UNFREEZE]
docs:
  - titre: "Hugging Face TRL – SFT Trainer"
    url: https://huggingface.co/docs/trl/sft_trainer
defis:
  - affirmation: "Le SFT affine un modèle sur des exemples de demandes suivies des réponses attendues."
    reponse: vrai
    explication: "Il apprend par imitation."
    phrase: "Le SFT est **un fine-tuning sur des paires demande et réponse idéale, que le modèle apprend à imiter**."
  - affirmation: "La qualité des exemples compte peu en SFT."
    reponse: faux
    explication: "Le modèle imite ce qu'il voit."
    phrase: "Entraîner sur des réponses bâclées : relire les exemples, le modèle imite leurs défauts."
---

## Définition

Le SFT est **un fine-tuning sur des paires demande et réponse idéale, que le modèle apprend à imiter**. Il précède souvent l'alignement par préférences.

## Analogie

Un apprenti qui recopie les réponses d'un maître pour en prendre le style.

## En pratique

```python
from datasets import Dataset

donnees = Dataset.from_list([
    {"prompt": "2+2 ?", "completion": "4"},   # réponse à imiter
    {"prompt": "Capitale du Japon ?", "completion": "Tokyo"},
])
print(donnees.column_names)
```

## Pièges courants

- Entraîner sur des réponses bâclées : relire les exemples, le modèle imite leurs défauts.
- Ignorer le gabarit de conversation du modèle : utiliser le même à l'entraînement et en service.

## À retenir

- Imitation d'exemples.
- La qualité prime sur la quantité.
