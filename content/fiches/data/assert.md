---
mot: ASSERT
titre: "assert"
niveau: 2
voir_aussi: [ETL, RAW, LEAK]
docs:
  - titre: "Python – The assert statement"
    url: https://docs.python.org/3/reference/simple_stmts.html#the-assert-statement
defis:
  - affirmation: "`assert (x > 0, \"message\")` n'échoue jamais."
    reponse: vrai
    explication: "Python teste un tuple non vide."
    phrase: "Écrire `assert (x > 0, \"message\")` : un tuple non vide est toujours vrai, il faut retirer les parenthèses."
  - affirmation: "`assert` reste actif avec `python -O`."
    reponse: faux
    explication: "L'option supprime ces instructions."
    phrase: "S'en servir pour valider la saisie d'un utilisateur : `python -O` supprime ces lignes, il faut un `if` et une exception."
---

## Définition

`assert` **vérifie qu'une condition est vraie et lève `AssertionError` sinon**. Dans un notebook ou un pipeline, il rend visibles les hypothèses sur les données, avant qu'une valeur absurde ne fausse le modèle en silence.

## Analogie

Le pilote qui coche sa liste avant de décoller : si une case est fausse, on ne part pas.

## En pratique

```python
ages = [31, 45, 27]
assert min(ages) >= 0, "âge négatif"   # s'arrête ici si c'est faux
assert len(ages) == 3, "lignes perdues"
print("données plausibles")
```

## Pièges courants

- S'en servir pour valider la saisie d'un utilisateur : `python -O` supprime ces lignes, il faut un `if` et une exception.
- Écrire `assert (x > 0, "message")` : un tuple non vide est toujours vrai, il faut retirer les parenthèses.

## À retenir

- Une hypothèse écrite est une hypothèse vérifiée.
- Désactivé par `-O` : pas une protection.
