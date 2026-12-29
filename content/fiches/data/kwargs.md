---
mot: KWARGS
titre: "**kwargs"
niveau: 3
voir_aussi: [PARAMETER, PIPELINE, SIGNATURE]
docs:
  - titre: "Python – Keyword Arguments"
    url: https://docs.python.org/3/tutorial/controlflow.html#keyword-arguments
defis:
  - affirmation: "Dans la signature, `**options` fonctionne comme `**kwargs`."
    reponse: vrai
    explication: "Seules les étoiles comptent."
    phrase: "Le nom `kwargs` est une convention."
  - affirmation: "Avec `**kwargs`, une faute de frappe dans un nom d'argument déclenche une erreur."
    reponse: faux
    explication: "L'argument est absorbé."
    phrase: "Laisser une option mal écrite disparaître dans le dictionnaire : valider les clés reçues ou nommer les paramètres."
---

## Définition

`**kwargs` **rassemble dans un dictionnaire les arguments nommés non prévus par la signature**. Il sert à relayer des options, au prix d'erreurs de frappe qui passent inaperçues.

## Analogie

Un colis « divers » : on y met tout ce qui n'a pas de case, sans vérifier l'étiquette.

## En pratique

```python
def entrainer(lr=0.1, **kwargs):
    return lr, kwargs

print(entrainer(lr=0.5, depth=3))   # (0.5, {'depth': 3})
print(entrainer(Ir=0.5))            # faute avalée, lr reste 0.1
```

## Pièges courants

- Laisser une option mal écrite disparaître dans le dictionnaire : valider les clés reçues ou nommer les paramètres.
- Confondre avec `*args` : celui-ci récupère les arguments positionnels.

## À retenir

- Deux étoiles : arguments nommés.
- Le nom `kwargs` est une convention.
- `**d` déballe aussi un dictionnaire à l'appel.
