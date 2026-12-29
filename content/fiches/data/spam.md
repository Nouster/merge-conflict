---
mot: SPAM
titre: "Détection de spam"
niveau: 1
voir_aussi: [RECALL, CONFUSION]
docs:
  - titre: "scikit-learn – Naive Bayes"
    url: https://scikit-learn.org/stable/modules/naive_bayes.html
defis:
  - affirmation: "Un filtre anti-spam est un exemple de classification binaire."
    reponse: vrai
    explication: "Deux classes : spam ou légitime."
    phrase: "**classification binaire de messages**"
  - affirmation: "Un filtre entraîné une fois reste efficace pour toujours."
    reponse: faux
    explication: "Les spams évoluent, il faut réentraîner."
    phrase: "les spammeurs changent de ruse, on réentraîne"
---

## Définition

La détection de spam est une **classification binaire de messages** : indésirable ou légitime. Le modèle apprend les indices à partir d'e-mails déjà étiquetés.

## Analogie

Un portier qui a vu défiler des milliers de publicités et les reconnaît à leur allure.

## En pratique

```python
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB

vec = CountVectorizer()
X = vec.fit_transform(["gagnez un prix", "réunion demain"])
clf = MultinomialNB().fit(X, ["spam", "ham"])  # apprend à trier
```

## Pièges courants

- Juger le filtre à la seule exactitude : avec peu de spams, il faut regarder précision et rappel.
- Croire le filtre réglé une fois pour toutes : les spammeurs changent de ruse, on réentraîne.

## À retenir

- Exemple type de classification binaire.
- Bloquer un vrai message coûte souvent plus qu'un spam oublié.
