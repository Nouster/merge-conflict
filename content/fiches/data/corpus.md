---
mot: CORPUS
titre: Corpus (collection de textes)
niveau: 3
voir_aussi: [TOKEN, TOKENIZER, STOPWORD, DATASET]
docs:
  - titre: NLTK Book – Accessing Text Corpora
    url: https://www.nltk.org/book/ch02.html
defis:
  - affirmation: "La qualité d'un corpus influence directement le modèle de langue appris."
    reponse: vrai
    explication: "Le modèle reflète ses textes."
    phrase: "Un modèle reflète les textes dont il a appris."
  - affirmation: "Des doublons dans un corpus sont sans effet."
    reponse: faux
    explication: "Ils surpondèrent des passages."
    phrase: "Garder les doublons : le modèle les mémorise et l'évaluation fuit, dédupliquer avant de découper."
---

## Définition

Un corpus est **un ensemble de textes rassemblés pour étudier la langue ou entraîner un modèle**. Sa composition décide de ce que le modèle saura, et de ses biais.

## Analogie

La bibliothèque où un apprenti a tout lu : il parle comme ses livres.

## En pratique

```python
from collections import Counter

corpus = ["le modèle apprend", "le modèle prédit", "le modèle apprend"]
textes = list(dict.fromkeys(corpus))        # déduplication
mots = Counter(m for t in textes for m in t.split())
print(len(textes), mots.most_common(2))
```

## Pièges courants

- Garder les doublons : le modèle les mémorise et l'évaluation fuit, dédupliquer avant de découper.
- Appliquer un modèle appris sur la presse à des tickets de support : le vocabulaire diffère, évaluer sur le domaine visé.

## À retenir

- Un modèle reflète les textes dont il a appris.
- Versionner le corpus comme du code.
