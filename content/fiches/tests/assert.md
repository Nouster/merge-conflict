---
mot: ASSERT
titre: "assert"
niveau: 1
voir_aussi: [ASSERTION, FAIL, EXPECT, TEST]
docs:
  - titre: "pytest – Assertions"
    url: https://docs.pytest.org/en/stable/how-to/assert.html
defis:
  - affirmation: "En Java, le mot-clé `assert` est désactivé par défaut."
    reponse: vrai
    explication: "Il faut lancer la JVM avec -ea."
    phrase: "En Java, oublier que `assert` est désactivé sans l'option `-ea`."
  - affirmation: "En Python, mettre la condition et le message entre les mêmes parenthèses ne change rien."
    reponse: faux
    explication: "On obtient un couple non vide, donc toujours vrai."
    phrase: "Écrire `assert(total == 42, \"total faux\")` en Python : ce couple est toujours vrai."
---

## Définition

`assert` est **un mot-clé qui vérifie qu'une condition est vraie** et lève une `AssertionError` sinon. pytest s'en sert directement pour écrire ses tests.

## Analogie

Le videur à l'entrée : la condition est remplie, on passe ; sinon tout s'arrête.

## En pratique

```text
def test_total():
    total = sum([40, 2])
    assert total == 42, "total faux"  # la vérification
```

## Pièges courants

- En Java, oublier que `assert` est désactivé sans l'option `-ea`.
- Écrire `assert(total == 42, "total faux")` en Python : ce couple est toujours vrai.

## À retenir

- Condition fausse : `AssertionError`.
- En Java, préférer les assertions de JUnit.
