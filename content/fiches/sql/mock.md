---
mot: MOCK
titre: MOCK
niveau: 2
voir_aussi: [SQLITE, ROLLBACK, TRANSACTION]
docs:
  - titre: Documentation Python – unittest.mock
    url: https://docs.python.org/3/library/unittest.mock.html
defis:
  - affirmation: "« Un mock vérifie que la requête SQL est correcte. »"
    reponse: faux
    explication: "Un mock n'exécute aucune requête : il renvoie ce qu'on lui a préparé."
    phrase: "Un mock ne vérifie pas le SQL : il renvoie ce qu'on lui a préparé."
  - affirmation: "« Un test unitaire peut remplacer la base par un faux objet. »"
    reponse: vrai
    explication: "C'est l'usage même du mock."
    phrase: "Un test unitaire peut remplacer la base par un faux objet."
---

## Définition

Un **mock** est un **faux objet** qui prend la place d'une dépendance, ici la base, pendant un test unitaire. On contrôle ce qu'il renvoie, ce qui rend le test rapide et isolé.

## Analogie

Un mannequin de vitrine à la place d'un vrai client : on teste la vitrine, sans dépendre d'un client réel.

## En pratique

```text
# Python
from unittest.mock import Mock
base = Mock()
base.execute.return_value = [("Ana", 3)]
```

## Pièges courants

- Un mock ne vérifie pas le SQL : il renvoie ce qu'on lui a préparé.
- Trop mocker : le test vérifie le faux objet, pas le code réel.

## À retenir

- Un test unitaire peut remplacer la base par un faux objet.
- Un test sur une vraie base (par exemple SQLite en mémoire) vérifie le SQL réel.
- Un mock accélère les tests, mais ne remplace pas la vérification du SQL.
