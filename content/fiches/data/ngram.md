---
mot: NGRAM
titre: "N-gram"
niveau: 2
voir_aussi: [COSINE, EXTRACTION]
docs:
  - titre: "scikit-learn – Text feature extraction"
    url: https://scikit-learn.org/stable/modules/feature_extraction.html
defis:
  - affirmation: "Augmenter n rend les suites plus rares."
    reponse: vrai
    explication: "Les combinaisons se multiplient."
    phrase: "Plus n grandit, plus les données se dispersent."
  - affirmation: "Retirer les négations ne change jamais le sens capté."
    reponse: faux
    explication: "La paire « pas bon » disparaîtrait."
    phrase: "Retirer « pas » comme mot vide avant de former les paires : vérifier la liste des mots filtrés."
---

## Définition

Un **ngram** est une **suite de n éléments consécutifs** (mots ou caractères). Il réintroduit un peu d'**ordre** que le simple sac de mots perd.

## Analogie

Lire par petites fenêtres : « pas bon » garde un sens que « pas » et « bon » séparés perdent.

## En pratique

```python
from sklearn.feature_extraction.text import CountVectorizer

v = CountVectorizer(ngram_range=(2, 2))
v.fit(["ce film est pas bon"])
v.get_feature_names_out()   # 'ce film', 'est pas', 'film est', 'pas bon'
```

## Pièges courants

- Monter n très haut : limiter n, les combinaisons explosent et deviennent rares.
- Retirer « pas » comme mot vide avant de former les paires : vérifier la liste des mots filtrés.

## À retenir

- n éléments qui se suivent.
- Plus n grandit, plus les données se dispersent.
