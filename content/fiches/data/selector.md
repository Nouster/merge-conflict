---
mot: SELECTOR
titre: "Sélecteur"
niveau: 3
voir_aussi: [DEPLOY, REPLICA, COMPOSE]
docs:
  - titre: "Kubernetes – Labels and Selectors"
    url: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/
  - titre: "scikit-learn – make_column_selector"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.compose.make_column_selector.html
defis:
  - affirmation: "Un Service Kubernetes envoie le trafic aux pods dont les labels correspondent à son sélecteur."
    reponse: vrai
    explication: "Le lien se fait par les labels."
    phrase: "Le sélecteur désigne les objets par leurs propriétés, comme des labels ou des types, et non un par un."
  - affirmation: "Un sélecteur qui ne trouve aucun pod provoque forcément une erreur à l'application."
    reponse: faux
    explication: "L'objet est accepté, mais reste sans destination."
    phrase: "Croire qu'une faute de label se voit tout de suite : le Service est accepté sans pod, vérifiez ses endpoints."
---

## Définition

Un **sélecteur** est **une règle qui choisit des objets d'après leurs caractéristiques**. Le sélecteur désigne les objets par leurs propriétés, comme des labels ou des types, et non un par un.

## Analogie

Un appel « toutes les personnes en gilet jaune » plutôt qu'une liste de noms.

## En pratique

```python
from sklearn.compose import make_column_selector

num = make_column_selector(dtype_include="number")  # par type
```

## Pièges courants

- Croire qu'une faute de label se voit tout de suite : le Service est accepté sans pod, vérifiez ses endpoints.
- Sélectionner toutes les colonnes numériques à l'aveugle : les identifiants suivent, excluez-les.

## À retenir

- Choisir par critère.
- Tester ce qui est réellement sélectionné.
