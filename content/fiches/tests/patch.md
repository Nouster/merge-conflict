---
mot: PATCH
titre: "patch (unittest.mock)"
niveau: 3
voir_aussi: [MOCK, STUB, IMPORT, FIXTURE]
docs:
  - titre: "Python – unittest.mock"
    url: https://docs.python.org/3/library/unittest.mock.html
defis:
  - affirmation: "Le bloc `with` restaure l'original tout seul."
    reponse: vrai
    explication: "La doublure disparaît à la sortie."
    phrase: "Le bloc `with` restaure tout seul."
  - affirmation: "Il faut toujours patcher le module qui définit la fonction."
    reponse: faux
    explication: "On vise l'endroit où le nom est utilisé."
    phrase: "Patcher le module d'origine alors que le code a déjà importé le nom ailleurs."
---

## Définition

`patch` **remplace temporairement un nom par une doublure** pendant un test, puis restaure l'original. En HTTP, PATCH désigne une modification partielle.

## Analogie

La doublure d'un acteur pour une seule scène : l'acteur revient ensuite.

## En pratique

```text
from unittest.mock import patch

from app import orders

def test_envoie_un_mail():
    # on patche le nom là où il est utilisé
    with patch("app.orders.send_mail") as fake:
        orders.confirm(42)
    fake.assert_called_once()
```

## Pièges courants

- Patcher le module d'origine alors que le code a déjà importé le nom ailleurs.
- Appeler `start()` sans `stop()` et laisser la doublure en place.

## À retenir

- Patcher là où le nom est cherché.
- Le bloc `with` restaure tout seul.
