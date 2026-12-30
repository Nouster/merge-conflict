---
mot: ANNOTATION
titre: "Annotation (étiquetage)"
niveau: 3
voir_aussi: [LABELED, KAPPA, TRUTH]
docs:
  - titre: "Label Studio – documentation"
    url: https://labelstud.io/guide/
defis:
  - affirmation: "L'accord entre deux annotateurs peut se chiffrer."
    reponse: vrai
    explication: "Le kappa de Cohen le fait."
    phrase: "L'accord entre annotateurs se mesure."
  - affirmation: "Une étiquette humaine est forcément exacte."
    reponse: faux
    explication: "Les annotateurs se trompent et divergent."
    phrase: "Tenir toute étiquette pour vraie : contrôler un échantillon à plusieurs annotateurs."
---

## Définition

L'**annotation** consiste à **attacher une étiquette humaine ou automatique à des données brutes** pour entraîner ou évaluer un modèle. Sa qualité plafonne celle du système.

## Analogie

Des professeurs qui corrigent des copies : sans barème commun, les notes ne se comparent pas.

## En pratique

```python
from sklearn.metrics import cohen_kappa_score

alice = ["spam", "ham", "spam", "ham", "spam", "ham"]
bob   = ["spam", "ham", "ham",  "ham", "spam", "ham"]

kappa = cohen_kappa_score(alice, bob)  # accord au-delà du hasard
print(round(kappa, 2))                 # 0.67
```

## Pièges courants

- Lancer l'étiquetage sans guide : écrire des règles avec des cas limites et les réviser.
- Tenir toute étiquette pour vraie : contrôler un échantillon à plusieurs annotateurs.

## À retenir

- Un guide commun avant de commencer.
- L'accord entre annotateurs se mesure.
- Le jeu de test mérite le plus de soin.
