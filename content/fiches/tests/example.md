---
mot: EXAMPLE
titre: Exemples concrets dans les tests
niveau: 3
voir_aussi: [HYPOTHESIS, CASE, GHERKIN, TABLE]
docs:
  - titre: Hypothesis – Documentation
    url: https://hypothesis.readthedocs.io/en/latest/
defis:
  - affirmation: "`@example` ajoute un cas fixe aux valeurs générées."
    reponse: vrai
    explication: "Les valeurs générées restent essayées."
    phrase: "`@example` complète les valeurs générées."
  - affirmation: "Quelques exemples couvrent toutes les entrées possibles."
    reponse: faux
    explication: "Ils n'en couvrent que certaines."
    phrase: "Croire que quelques exemples couvrent toutes les entrées possibles."
---

## Définition

Un exemple est **un cas concret avec des entrées choisies**. En test basé sur les propriétés, `@example` impose un cas en plus des valeurs générées.

## Analogie

Un professeur énonce la règle générale puis ajoute le cas piège à toujours vérifier.

## En pratique

```text
from hypothesis import example, given, strategies as st

@given(st.text())
@example("")  # ce cas est toujours essayé
def test_double_inversion(s):
    assert s[::-1][::-1] == s
```

## Pièges courants

- Croire que quelques exemples couvrent toutes les entrées possibles.
- Oublier d'ajouter en exemple fixe un bug déjà corrigé.

## À retenir

- Un exemple fixe des entrées précises.
- `@example` complète les valeurs générées.
