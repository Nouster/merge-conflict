---
mot: TEARDOWN
titre: "Démontage"
niveau: 1
voir_aussi: [SETUP, AFTERALL, AFTEREACH, CLOSE]
docs:
  - titre: "pytest – Fixtures"
    url: https://docs.pytest.org/en/stable/how-to/fixtures.html
defis:
  - affirmation: "Le teardown sert à ranger après le test."
    reponse: vrai
    explication: "Il fait place nette."
    phrase: "Le teardown range après le test."
  - affirmation: "Un nettoyage écrit à la fin du test s'exécute toujours."
    reponse: faux
    explication: "Un échec l'interrompt avant."
    phrase: "Nettoyer à la fin du test lui-même : un échec saute le nettoyage."
---

## Définition

Le **teardown** est **la phase de rangement** après un test : fermer, supprimer, remettre à zéro. Il évite qu'un test laisse des traces qui faussent les suivants.

## Analogie

Ranger la cuisine après avoir cuisiné, pour le repas suivant.

## En pratique

```text
import pytest

@pytest.fixture
def fichier(tmp_path):
    f = open(tmp_path / "a.txt", "w")
    yield f
    f.close()  # teardown : exécuté après le test
```

## Pièges courants

- Nettoyer à la fin du test lui-même : un échec saute le nettoyage.
- Oublier de fermer une connexion ou un fichier.

## À retenir

- Le teardown range après le test.
- Il s'exécute même si le test échoue.
