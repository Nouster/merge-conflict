---
mot: TOKENIZER
titre: "Tokenizer"
niveau: 3
voir_aussi: [BPE, EMBED, LLM, TOKEN]
docs:
  - titre: "Hugging Face – Tokenizers"
    url: https://huggingface.co/docs/transformers/main_classes/tokenizer
defis:
  - affirmation: "Un modèle doit être servi avec le tokenizer utilisé à son entraînement."
    reponse: vrai
    explication: "Les identifiants n'ont de sens qu'avec ce vocabulaire."
    phrase: "Le modèle et son tokenizer forment une paire indissociable."
  - affirmation: "Un token correspond toujours à un mot entier."
    reponse: faux
    explication: "Un mot peut être découpé en plusieurs morceaux."
    phrase: "Compter un token par mot : un mot rare est souvent coupé en plusieurs morceaux, mesurez avec le vrai outil."
---

## Définition

Un **tokenizer** **découpe le texte en unités et les convertit en identifiants** que le modèle comprend. Le modèle et son tokenizer forment une paire indissociable.

## Analogie

Un dictionnaire numéroté : changez d'édition et les numéros désignent d'autres mots.

## En pratique

```python
from transformers import AutoTokenizer

def encoder(nom_modele, textes):
    tok = AutoTokenizer.from_pretrained(nom_modele)
    return tok(textes, truncation=True, max_length=512)  # texte -> ids
```

## Pièges courants

- Compter un token par mot : un mot rare est souvent coupé en plusieurs morceaux, mesurez avec le vrai outil.
- Tronquer sans le voir : surveillez la longueur, la fin du document peut disparaître.

## À retenir

- Texte → identifiants.
- Versionner avec le modèle.
