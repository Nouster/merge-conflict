---
mot: RANGE
titre: "range() de Python"
niveau: 2
voir_aussi: [PARAMETER, LOOP, EDGE, BOUND]
docs:
  - titre: "pytest – Parametrize"
    url: https://docs.pytest.org/en/stable/how-to/parametrize.html
defis:
  - affirmation: "`range(3)` commence à 0."
    reponse: vrai
    explication: "Il donne 0, 1 et 2."
    phrase: "`range(3)` commence à 0."
  - affirmation: "La borne de fin de `range` est incluse."
    reponse: faux
    explication: "Elle est exclue."
    phrase: "Croire que la borne de fin est incluse."
---

## Définition

`range(a, b)` produit les entiers **de `a` inclus à `b` exclu**. Avec `parametrize`, il génère un cas de test par valeur.

## Analogie

Une réservation d'hôtel du 3 au 6 : on dort les nuits 3, 4 et 5.

## En pratique

```text
import pytest

@pytest.mark.parametrize("n", range(1, 4))   # 1, 2, 3
def test_positif(n):
    assert n > 0

$ pytest -q
3 passed
```

## Pièges courants

- Croire que la borne de fin est incluse.
- Générer des milliers de cas identiques au lieu de viser les limites.

## À retenir

- Début inclus, fin exclue.
- `range(3)` commence à 0.
