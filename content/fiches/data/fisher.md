---
mot: FISHER
titre: Fisher (test exact)
niveau: 3
voir_aussi: [PVALUE, ODDS, MCNEMAR]
docs:
  - titre: SciPy – fisher_exact
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.fisher_exact.html
defis:
  - affirmation: "Le test exact de Fisher convient aux petits effectifs."
    reponse: vrai
    explication: "Il calcule la probabilité exacte."
    phrase: "Il convient aux petits effectifs, là où le khi-deux approxime mal."
  - affirmation: "Une grande p-value prouve que les deux groupes sont identiques."
    reponse: faux
    explication: "Elle ne prouve rien de tel."
    phrase: "Lire une grande p-value comme une preuve d'égalité : le test manque peut-être de données, donner l'effet et sa marge."
---

## Définition

Le test exact de Fisher vérifie **si deux variables à deux modalités sont liées**, à partir d'un tableau 2×2. Il calcule la probabilité exacte sous l'hypothèse d'indépendance, avec les totaux fixés.

## Analogie

Vérifier si quelqu'un devine vraiment, ou a eu de la chance, en comptant tous les tirages possibles.

## En pratique

```python
from scipy import stats

# lignes : version A, version B ; colonnes : échec, succès
table = [[1, 9], [7, 3]]
odds, p = stats.fisher_exact(table)
print(round(odds, 3), round(p, 3))
```

## Pièges courants

- Lire une grande p-value comme une preuve d'égalité : le test manque peut-être de données, donner l'effet et sa marge.
- Refaire le test après chaque nouvel utilisateur d'un A/B : les faux positifs montent, fixer la taille à l'avance.

## À retenir

- Il convient aux petits effectifs, là où le khi-deux approxime mal.
- Toujours joindre la taille de l'effet.
