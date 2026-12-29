---
mot: BPE
titre: "BPE (byte pair encoding)"
niveau: 3
voir_aussi: [TOKENIZER, TOKEN, CORPUS]
docs:
  - titre: "Tokenizers – Models"
    url: https://huggingface.co/docs/tokenizers/api/models
defis:
  - affirmation: "Avec le BPE, un seul mot peut produire plusieurs jetons."
    reponse: vrai
    explication: "Les mots rares sont découpés."
    phrase: "Un mot peut donner plusieurs jetons."
  - affirmation: "On peut remplacer librement le tokenizer d'un modèle entraîné."
    reponse: faux
    explication: "Les identifiants appris n'auraient plus le même sens."
    phrase: "Changer de tokenizer sans changer le modèle : les identifiants ne correspondent plus, les garder ensemble."
---

## Définition

Le **BPE** construit un vocabulaire en **fusionnant à répétition la paire de symboles voisins la plus fréquente**. Un mot rare se découpe ainsi en morceaux connus au lieu de devenir un jeton inconnu.

## Analogie

Des abréviations de messagerie : les suites que l'on tape le plus finissent par avoir leur propre raccourci.

## En pratique

```python
from collections import Counter

mots = [list("lower"), list("lowest"), list("low")]
paires = Counter()
for m in mots:
    paires.update(zip(m, m[1:]))      # paires voisines

meilleure = paires.most_common(1)[0]
print(meilleure)                      # (('l', 'o'), 3)
```

## Pièges courants

- Changer de tokenizer sans changer le modèle : les identifiants ne correspondent plus, les garder ensemble.
- Estimer le nombre de jetons en comptant les mots : compter avec le tokenizer réel.

## À retenir

- Fusions apprises sur un corpus.
- Un mot peut donner plusieurs jetons.
- Tokenizer et modèle vont de pair.
