---
mot: GINI
titre: "Impureté de Gini"
niveau: 1
voir_aussi: [VOTE, ALGORITHM, TUNE]
docs:
  - titre: "scikit-learn – Arbres de décision"
    url: https://scikit-learn.org/stable/modules/tree.html
defis:
  - affirmation: "Un arbre cherche à augmenter l'impureté."
    reponse: faux
    explication: "Il cherche à la réduire."
    phrase: "Croire qu'un Gini élevé est bon : dans un arbre, on cherche à le faire baisser."
  - affirmation: "Un nœud d'une seule classe a une impureté de Gini nulle."
    reponse: vrai
    explication: "Aucun mélange."
    phrase: "0 = nœud pur."
---

## Définition

L'indice de **Gini** mesure **le mélange des classes dans un nœud d'arbre** : 0 si tous les exemples sont de la même classe. L'arbre choisit la question qui le fait le plus baisser.

## Analogie

Un tiroir de chaussettes : d'une seule couleur, aucun risque de dépareiller.

## En pratique

```python
def gini(effectifs):
    total = sum(effectifs)
    return 1 - sum((n / total) ** 2 for n in effectifs)

print(gini([10, 0]))   # 0.0, nœud pur
print(gini([5, 5]))    # 0.5, mélange maximal à deux classes
```

## Pièges courants

- Croire qu'un Gini élevé est bon : dans un arbre, on cherche à le faire baisser.
- Confondre avec le coefficient de Gini des revenus : même auteur, usage différent.

## À retenir

- 0 = nœud pur.
- L'arbre choisit la coupe qui réduit l'impureté.
