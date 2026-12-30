---
mot: UNIQUENESS
titre: "Uniqueness (unicité)"
niveau: 2
voir_aussi: [DEDUP, MISSING]
docs:
  - titre: "pandas – Series.is_unique"
    url: https://pandas.pydata.org/docs/reference/api/pandas.Series.is_unique.html
defis:
  - affirmation: "Une même personne peut exister sous deux identifiants différents."
    reponse: vrai
    explication: "L'identifiant technique ne garantit pas l'unicité réelle."
    phrase: "Croire qu'un identifiant technique unique suffit : la même personne peut avoir deux identifiants."
  - affirmation: "L'unicité désigne l'action de supprimer les doublons."
    reponse: faux
    explication: "C'est la propriété vérifiée, pas l'action."
    phrase: "C'est une **propriété à contrôler**, distincte de l'action qui supprime les doublons."
---

## Définition

L'**uniqueness** (unicité) exige que **chaque entité apparaisse une seule fois**. C'est une **propriété à contrôler**, distincte de l'action qui supprime les doublons.

## Analogie

Les places numérotées d'une salle : deux billets pour le même siège signalent un problème avant même le spectacle.

## En pratique

```python
import pandas as pd

clients = pd.DataFrame({"id": [1, 2, 2], "nom": ["A", "B", "B"]})
clients["id"].is_unique                    # False
taux = clients["id"].nunique() / len(clients)  # 0.67
assert taux > 0.5, "trop de doublons"
```

## Pièges courants

- Vérifier l'unicité ligne entière seulement : contrôler la clé métier.
- Croire qu'un identifiant technique unique suffit : la même personne peut avoir deux identifiants.

## À retenir

- Un contrôle de qualité, à automatiser.
- Elle se juge sur une clé choisie.
