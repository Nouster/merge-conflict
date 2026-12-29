---
mot: CSV
titre: "CSV (valeurs séparées par des virgules)"
niveau: 3
voir_aussi: [PARQUET, PARSE]
docs:
  - titre: "pandas – read_csv"
    url: https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html
  - titre: "RFC 4180"
    url: https://www.rfc-editor.org/rfc/rfc4180
defis:
  - affirmation: "Un fichier CSV ne transporte pas le type de ses colonnes."
    reponse: vrai
    explication: "Tout y est texte : le lecteur devine."
    phrase: "Un CSV est **un fichier texte sans types : une ligne par enregistrement, des séparateurs entre les champs**."
  - affirmation: "On peut découper un CSV sans risque avec line.split(\",\")."
    reponse: faux
    explication: "Un champ entre guillemets peut contenir une virgule."
    phrase: "Découper à la main avec `split(\",\")` : un champ entre guillemets peut contenir une virgule, utilisez un vrai lecteur CSV."
---

## Définition

Un CSV est **un fichier texte sans types : une ligne par enregistrement, des séparateurs entre les champs**. Il est lisible partout, mais laisse au lecteur le soin de deviner nombres, dates et encodage.

## Analogie

Un tableau recopié à la machine à écrire : tout le monde peut le lire, mais les formats de cellules ont disparu.

## En pratique

```python
import csv
import io

texte = 'id,titre\n1,"Guide, partie 2"\n'
lignes = list(csv.reader(io.StringIO(texte)))
print(lignes[1])  # la virgule entre guillemets reste dans le champ
print(type(lignes[1][0]))  # str : aucun type n'est conservé
```

## Pièges courants

- Découper à la main avec `split(",")` : un champ entre guillemets peut contenir une virgule, utilisez un vrai lecteur CSV.
- Laisser pandas deviner les types : un code postal perd son zéro initial, précisez `dtype`.

## À retenir

- Texte brut, sans schéma.
- Toujours préciser encodage, séparateur et types.
