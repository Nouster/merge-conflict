---
mot: REGEX
titre: "Expression régulière"
niveau: 3
voir_aussi: [TOKENIZER, PARSE, CLEAN]
docs:
  - titre: "Python – module re"
    url: https://docs.python.org/3/library/re.html
  - titre: "pandas – Series.str.replace"
    url: https://pandas.pydata.org/docs/reference/api/pandas.Series.str.replace.html
defis:
  - affirmation: "Depuis pandas 2.0, str.replace traite le motif comme du texte littéral par défaut."
    reponse: vrai
    explication: "Il faut passer regex=True pour un motif."
    phrase: "Depuis pandas 2.0, str.replace cherche du texte littéral tant que regex=True n'est pas précisé."
  - affirmation: "Des quantificateurs imbriqués sont sans risque sur des entrées longues."
    reponse: faux
    explication: "Ils peuvent provoquer un retour arrière exponentiel."
    phrase: "Imbriquer des quantificateurs : un motif comme (a+)+$ peut geler le service, simplifiez-le et testez des entrées longues."
---

## Définition

Une **expression régulière** est **un motif qui décrit un ensemble de chaînes**. Depuis pandas 2.0, str.replace cherche du texte littéral tant que regex=True n'est pas précisé.

## Analogie

Un avis de recherche : on ne donne pas le nom, on décrit le signalement.

## En pratique

```python
import pandas as pd

s = pd.Series(["a   b", "c \t d"])
propre = s.str.replace(r"\s+", " ", regex=True)  # motif, pas texte
print(propre.tolist())
```

## Pièges courants

- Imbriquer des quantificateurs : un motif comme (a+)+$ peut geler le service, simplifiez-le et testez des entrées longues.
- Oublier la chaîne brute : écrivez r"..." pour que les antislashs arrivent intacts.

## À retenir

- Motif, pas texte exact.
- Tester les cas limites.
