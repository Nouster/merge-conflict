---
mot: TRACE
titre: "Trace"
niveau: 3
voir_aussi: [MONITOR, EYE, FEEDBACK]
docs:
  - titre: "MLflow – Tracing"
    url: https://mlflow.org/docs/latest/genai/tracing/
  - titre: "NumPy – trace"
    url: https://numpy.org/doc/stable/reference/generated/numpy.trace.html
defis:
  - affirmation: "Une trace d'exécution enregistre les étapes d'une requête avec leurs durées."
    reponse: vrai
    explication: "On voit où le temps passe."
    phrase: "Une trace est **le récit d'une requête, étape par étape, avec entrées, sorties et durées**."
  - affirmation: "On peut tracer des prompts contenant des données personnelles sans précaution."
    reponse: faux
    explication: "Il faut les masquer."
    phrase: "Journaliser les prompts avec des données personnelles : les masquer avant d'enregistrer."
---

## Définition

Une trace est **le récit d'une requête, étape par étape, avec entrées, sorties et durées**. En algèbre, la trace est la somme de la diagonale d'une matrice.

## Analogie

Le suivi d'un colis : chaque passage est horodaté.

## En pratique

```python
import time

trace = []

def etape(nom, f, x):
    t = time.perf_counter()
    r = f(x)
    trace.append((nom, x, r, time.perf_counter() - t))
    return r

etape("nettoyer", str.strip, "  salut ")
print(trace)
```

## Pièges courants

- Journaliser les prompts avec des données personnelles : les masquer avant d'enregistrer.
- Ne tracer que la réponse finale : garder aussi les étapes intermédiaires.

## À retenir

- Étapes, entrées, sorties, durées.
- Indispensable pour déboguer une chaîne LLM.
