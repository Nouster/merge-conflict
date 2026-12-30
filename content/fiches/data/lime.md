---
mot: LIME
titre: LIME
niveau: 2
voir_aussi: [SHAP, PDP, ICE]
docs:
  - titre: LIME – dépôt officiel
    url: https://github.com/marcotcr/lime
defis:
  - affirmation: "Une explication LIME ne vaut qu'autour de l'exemple étudié."
    reponse: vrai
    explication: "Elle est locale."
    phrase: "Généraliser une explication à tout le modèle : elle est locale, examiner d'autres exemples."
  - affirmation: "LIME résume le comportement global du modèle."
    reponse: faux
    explication: "Il explique une prédiction."
    phrase: "Il n'explique pas le comportement global."
---

## Définition

LIME **explique une prédiction précise en approchant le modèle, dans son voisinage, par un modèle simple**. Il n'explique pas le comportement global.

## Analogie

Une carte de quartier : plate et fidèle ici, fausse à l'échelle de la planète.

## En pratique

```python
from lime.lime_tabular import LimeTabularExplainer
from sklearn.datasets import load_iris
from sklearn.ensemble import RandomForestClassifier

X, y = load_iris(return_X_y=True)
modele = RandomForestClassifier(random_state=0).fit(X, y)
explainer = LimeTabularExplainer(X, mode="classification", random_state=0)
exp = explainer.explain_instance(X[0], modele.predict_proba)  # une seule ligne
print(exp.as_list())
```

## Pièges courants

- Généraliser une explication à tout le modèle : elle est locale, examiner d'autres exemples.
- La croire parfaitement stable : les perturbations sont aléatoires, fixer la graine et comparer plusieurs tirages.

## À retenir

- Explication locale.
- Le modèle d'origine reste une boîte noire.
