---
mot: PEFT
titre: "PEFT (Parameter-Efficient Fine-Tuning)"
niveau: 3
voir_aussi: [SFT, UNFREEZE, PRUNING]
docs:
  - titre: "Hugging Face – PEFT"
    url: https://huggingface.co/docs/peft/index
defis:
  - affirmation: "Le PEFT n'entraîne qu'une petite part des paramètres d'un grand modèle."
    reponse: vrai
    explication: "Le reste demeure gelé."
    phrase: "Le PEFT regroupe **les méthodes de fine-tuning qui n'entraînent qu'un petit nombre de paramètres en gelant le reste**."
  - affirmation: "Un adaptateur peut être livré sans préciser son modèle de base."
    reponse: faux
    explication: "Il ne fonctionne qu'avec lui."
    phrase: "Livrer l'adaptateur sans noter le modèle de base : fixer son nom et sa révision."
---

## Définition

Le PEFT regroupe **les méthodes de fine-tuning qui n'entraînent qu'un petit nombre de paramètres en gelant le reste**. LoRA en est la plus connue.

## Analogie

Ajouter des notes en marge d'un gros manuel au lieu de le réimprimer.

## En pratique

```python
from peft import LoraConfig, get_peft_model
from transformers import GPT2Config, GPT2LMHeadModel

base = GPT2LMHeadModel(GPT2Config(n_layer=2, n_embd=64, n_head=2))
config = LoraConfig(task_type="CAUSAL_LM", r=4,
                    target_modules=["c_attn"], fan_in_fan_out=True)
modele = get_peft_model(base, config)
modele.print_trainable_parameters()  # une petite part seulement
```

## Pièges courants

- Livrer l'adaptateur sans noter le modèle de base : fixer son nom et sa révision.
- Attendre le même résultat qu'un fine-tuning complet dans tous les cas : comparer sur sa tâche.

## À retenir

- Peu de poids entraînés.
- Adaptateur et base vont ensemble.
