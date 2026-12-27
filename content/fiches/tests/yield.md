---
mot: YIELD
titre: "yield (fixture pytest)"
niveau: 2
voir_aussi: [SETUP, TEARDOWN, CLOSE]
docs:
  - titre: "pytest – How to use fixtures"
    url: https://docs.pytest.org/en/stable/how-to/fixtures.html
defis:
  - affirmation: "Le code placé après `yield` s'exécute même quand le test échoue."
    reponse: vrai
    explication: "pytest termine la fixture dans tous les cas."
    phrase: "Le nettoyage a lieu même si le test échoue."
  - affirmation: "Le code placé après un `return` sert au nettoyage."
    reponse: faux
    explication: "Après `return`, rien ne s'exécute."
    phrase: "Utiliser `return` et croire que le code suivant s'exécutera."
---

## Définition

Dans une fixture pytest, **`yield` fournit la valeur au test puis suspend la fonction** : le code placé après sert au nettoyage. Préparation et rangement restent au même endroit.

## Analogie

Prêter un livre : on le tend, on attend qu'on le rende, puis on le range.

## En pratique

```text
@pytest.fixture
def client():
    c = creer_client()   # préparation
    yield c              # le test s'exécute ici
    c.close()            # nettoyage
```

## Pièges courants

- Utiliser `return` et croire que le code suivant s'exécutera.
- Croire que le nettoyage est sauté quand le test échoue.

## À retenir

- Avant `yield` : préparation ; après : nettoyage.
- Le nettoyage a lieu même si le test échoue.
