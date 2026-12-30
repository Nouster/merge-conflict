---
mot: SCOPE
titre: "Portée d'une fixture"
niveau: 3
voir_aussi: [FIXTURE, SESSION, ISOLATE, LIFECYCLE]
docs:
  - titre: "pytest – Fixture scopes"
    url: https://docs.pytest.org/en/stable/how-to/fixtures.html
defis:
  - affirmation: "Par défaut, une fixture pytest est recréée pour chaque test."
    reponse: vrai
    explication: "La portée par défaut est la fonction."
    phrase: "La portée par défaut est la fonction."
  - affirmation: "Une fixture de session peut dépendre d'une fixture de fonction."
    reponse: faux
    explication: "pytest lève ScopeMismatch."
    phrase: "Demander une fixture de portée courte depuis une fixture de portée longue : pytest lève `ScopeMismatch`."
---

## Définition

La portée d'une fixture **fixe combien de temps son instance est réutilisée** : par test, classe, module, paquet ou session. Élargir la portée fait gagner du temps mais partage l'état.

## Analogie

Une serviette par personne, ou une seule pour toute l'équipe.

## En pratique

```text
import pytest

@pytest.fixture(scope="module")
def base():
    donnees = []          # partagée par tous les tests du module
    yield donnees
    donnees.clear()       # nettoyage à la fin du module
```

## Pièges courants

- Mettre une fixture modifiable en portée large : un test voit les restes d'un autre.
- Demander une fixture de portée courte depuis une fixture de portée longue : pytest lève `ScopeMismatch`.

## À retenir

- La portée par défaut est la fonction.
- Plus la portée est large, plus le nettoyage doit être soigné.
