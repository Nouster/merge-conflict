---
mot: HYPOTHESIS
titre: "Hypothesis, tests de propriétés en Python"
niveau: 3
voir_aussi: [SHRINK, SEED, RANDOM, EXAMPLE]
docs:
  - titre: "Documentation – Hypothesis"
    url: https://hypothesis.readthedocs.io/en/latest/
defis:
  - affirmation: "Hypothesis rejoue les exemples en échec au lancement suivant."
    reponse: vrai
    explication: "Ils sont gardés dans une base locale."
    phrase: "Les exemples en échec sont mémorisés et rejoués au lancement suivant."
  - affirmation: "Un test de propriété peut recopier l'algorithme testé dans son assertion."
    reponse: faux
    explication: "Le même bug passerait des deux côtés."
    phrase: "Recopier l'algorithme testé dans l'assertion : le test valide alors le même bug."
---

## Définition

**Hypothesis génère des entrées** pour vérifier qu'une propriété reste vraie, au lieu de tester quelques exemples choisis à la main. Quand un cas échoue, la bibliothèque le réduit à un contre-exemple plus simple.

## Analogie

Un contrôleur qui essaie toutes sortes de colis sur une balance, puis garde le plus petit qui la dérègle. Il n'en essaie toutefois qu'un échantillon, pas la totalité.

## En pratique

```text
from hypothesis import given, strategies as st

@given(st.lists(st.integers()))
def test_tri_idempotent(xs):
    # la propriété doit tenir pour toute liste générée
    assert sorted(sorted(xs)) == sorted(xs)
```

## Pièges courants

- Recopier l'algorithme testé dans l'assertion : le test valide alors le même bug.
- Filtrer trop d'entrées avec `assume` : la génération devient lente et le contrôle de santé échoue.

## À retenir

- Une propriété décrit ce qui est toujours vrai.
- Les exemples en échec sont mémorisés et rejoués au lancement suivant.
- `@example` impose un cas précis en plus des cas générés.
