---
mot: CONFTEST
titre: "conftest.py (pytest)"
niveau: 3
voir_aussi: [FIXTURE, SCOPE, SETUP, ROOT]
docs:
  - titre: "pytest – Fixtures"
    url: https://docs.pytest.org/en/stable/reference/fixtures.html
defis:
  - affirmation: "La portée d'un `conftest.py` suit l'arborescence."
    reponse: vrai
    explication: "Elle couvre le dossier et ses enfants."
    phrase: "La portée suit l'arborescence."
  - affirmation: "Il faut importer `conftest.py` dans chaque test."
    reponse: faux
    explication: "pytest le charge seul."
    phrase: "Importer le fichier à la main dans les tests."
---

## Définition

`conftest.py` est **le fichier où pytest trouve des fixtures partagées sans import**. Il vaut pour son dossier et ses sous-dossiers.

## Analogie

La salle commune d'un étage : tous les bureaux de l'étage s'en servent.

## En pratique

```text
# tests/conftest.py
import pytest

@pytest.fixture
def panier():
    return []  # disponible dans tous les tests du dossier

# tests/test_panier.py : aucun import nécessaire
def test_vide(panier):
    assert panier == []
```

## Pièges courants

- Importer le fichier à la main dans les tests.
- Tout mettre à la racine et rendre l'origine des fixtures obscure.

## À retenir

- pytest le découvre tout seul.
- La portée suit l'arborescence.
