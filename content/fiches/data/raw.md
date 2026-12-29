---
mot: RAW
titre: "Raw data (données brutes)"
niveau: 2
voir_aussi: [ETL, ASSERT, LEAK]
docs:
  - titre: "Wikipedia – Raw data"
    url: https://en.wikipedia.org/wiki/Raw_data
defis:
  - affirmation: "Conserver les données brutes aide à reproduire un résultat."
    reponse: vrai
    explication: "On peut rejouer le nettoyage."
    phrase: "On les conserve intactes et tout nettoyage produit une nouvelle version : le résultat reste ainsi reproductible."
  - affirmation: "Des données brutes sont forcément exactes."
    reponse: faux
    explication: "La source peut se tromper."
    phrase: "Croire que brut veut dire juste : la source peut contenir des erreurs, on la contrôle avant usage."
---

## Définition

Les données *raw* sont les données **brutes, exactement telles que la source les a livrées**. On les conserve intactes et tout nettoyage produit une nouvelle version : le résultat reste ainsi reproductible.

## Analogie

Le négatif d'une photo : on tire autant de retouches qu'on veut sans l'abîmer.

## En pratique

```python
brut = [" 12", "7 ", "n/a", "12"]

propre = [int(v) for v in brut if v.strip().isdigit()]
print(brut)    # l'original n'a pas bougé
print(propre)
```

## Pièges courants

- Corriger à la main le fichier d'origine : la correction est perdue et invisible, il faut l'écrire dans un script.
- Croire que brut veut dire juste : la source peut contenir des erreurs, on la contrôle avant usage.

## À retenir

- Le brut se lit, il ne se modifie pas.
- Chaque nettoyage est un script rejouable.
