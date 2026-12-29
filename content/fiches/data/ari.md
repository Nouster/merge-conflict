---
mot: ARI
titre: "ARI (Adjusted Rand Index)"
niveau: 2
voir_aussi: [KMEANS, AMI, NMI]
docs:
  - titre: "scikit-learn – adjusted_rand_score"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.adjusted_rand_score.html
defis:
  - affirmation: "Renommer les groupes ne change pas le score."
    reponse: vrai
    explication: "Seules les paires ensemble ou séparées comptent."
    phrase: "Insensible au renommage des groupes."
  - affirmation: "Ce score ne peut jamais être négatif."
    reponse: faux
    explication: "Un accord pire que le hasard donne un score négatif."
    phrase: "Un accord inférieur au hasard donne un score négatif."
---

## Définition

L'**ARI** compare deux regroupements en regardant, **pour chaque paire de points**, s'ils sont ensemble ou séparés dans les deux, avec une **correction du hasard**. Il vaut 1 pour des partitions identiques.

## Analogie

Deux organisateurs placent des invités à table : on vérifie pour chaque duo s'ils sont d'accord, peu importe le numéro des tables.

## En pratique

```python
from sklearn.metrics import adjusted_rand_score

vrai = [0, 0, 1, 1]
trouve = [1, 1, 0, 0]                     # mêmes groupes, autres noms
adjusted_rand_score(vrai, trouve)         # 1.0
adjusted_rand_score(vrai, [0, 1, 0, 1])   # négatif
```

## Pièges courants

- Comparer les numéros de clusters un à un : seuls les regroupements comptent, pas les noms.
- L'utiliser sans étiquettes de référence : choisir alors une mesure interne comme la silhouette.

## À retenir

- 1 = identiques, environ 0 = hasard.
- Insensible au renommage des groupes.
- Un accord inférieur au hasard donne un score négatif.
