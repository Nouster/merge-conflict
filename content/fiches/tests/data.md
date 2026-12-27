---
mot: DATA
titre: "Data (données)"
niveau: 1
voir_aussi: [VALUE, INPUT, FAKE]
docs:
  - titre: "pytest – Parametrize"
    url: https://docs.pytest.org/en/stable/how-to/parametrize.html
defis:
  - affirmation: "Les valeurs limites aident à trouver des défauts."
    reponse: vrai
    explication: "Les erreurs se cachent aux frontières."
    phrase: "Choisir des valeurs normales et limites."
  - affirmation: "Les vraies données de clients sont idéales pour les tests."
    reponse: faux
    explication: "C'est un risque de fuite."
    phrase: "Utiliser de vraies données personnelles dans les tests."
---

## Définition

Les **data** sont les **informations fournies au code** pendant un test. Des données bien choisies, normales et limites, révèlent davantage de défauts.

## Analogie

Les ingrédients d'un essai en cuisine : changez-les pour voir si la recette tient.

## En pratique

```text
import pytest

@pytest.mark.parametrize("age, attendu", [
    (17, False),  # juste sous la limite
    (18, True),
])
def test_majorite(age, attendu):
    assert (age >= 18) == attendu
```

## Pièges courants

- Utiliser de vraies données personnelles dans les tests.
- Ne tester que des valeurs « normales ».

## À retenir

- Choisir des valeurs normales et limites.
- Jamais de vraies données personnelles.
