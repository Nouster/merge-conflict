---
mot: FOREST
titre: "Forêt aléatoire"
niveau: 1
voir_aussi: [STUMP, ENSEMBLE]
docs:
  - titre: "scikit-learn – Ensembles"
    url: https://scikit-learn.org/stable/modules/ensemble.html
defis:
  - affirmation: "Une forêt aléatoire est aussi facile à lire qu'un arbre unique."
    reponse: faux
    explication: "Des dizaines d'arbres ne se lisent pas d'un coup d'œil."
    phrase: "Lire la forêt comme un seul arbre : utiliser les importances de variables pour l'expliquer."
  - affirmation: "Les arbres d'une forêt aléatoire sont volontairement différents les uns des autres."
    reponse: vrai
    explication: "Des arbres identiques n'apporteraient rien."
    phrase: "Beaucoup d'arbres, variés par le hasard."
---

## Définition

Une **random forest** entraîne **beaucoup d'arbres différents et combine leurs réponses**. Le hasard sur les données et les variables les rend variés, et leurs erreurs se compensent.

## Analogie

Demander à cent personnes d'estimer le poids d'un gâteau : la moyenne bat souvent l'expert isolé.

## En pratique

```python
from sklearn.ensemble import RandomForestClassifier

X, y = [[0], [1], [2], [3]], [0, 0, 1, 1]
foret = RandomForestClassifier(n_estimators=50, random_state=0)
print(foret.fit(X, y).predict([[3]]))  # réponse combinée de 50 arbres
```

## Pièges courants

- Lire la forêt comme un seul arbre : utiliser les importances de variables pour l'expliquer.
- Ajouter des arbres en espérant réparer de mauvaises données : améliorer d'abord les variables.

## À retenir

- Beaucoup d'arbres, variés par le hasard.
- La combinaison réduit l'instabilité d'un arbre seul.
