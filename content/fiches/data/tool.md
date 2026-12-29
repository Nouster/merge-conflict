---
mot: TOOL
titre: Tool (outil d'un agent)
niveau: 3
voir_aussi: [AGENT, REACT, HANDOFF]
docs:
  - titre: Model Context Protocol – Server concepts
    url: https://modelcontextprotocol.io/docs/learn/server-concepts
defis:
  - affirmation: "La description d'un outil aide le modèle à décider quand l'appeler."
    reponse: vrai
    explication: "Le modèle ne voit que le nom, la description et le schéma."
    phrase: "Le modèle choisit à partir du nom, de la description et du schéma."
  - affirmation: "Le modèle exécute lui-même le code de l'outil."
    reponse: faux
    explication: "Il ne fait que demander l'appel."
    phrase: "Exécuter les arguments sans contrôle : le modèle peut se tromper, les valider et limiter les droits."
---

## Définition

Un outil est **une fonction décrite au modèle pour qu'il puisse demander son appel**. L'application exécute la demande puis renvoie le résultat au modèle, qui poursuit sa réponse.

## Analogie

Un chef qui réclame un ingrédient : c'est le commis qui va le chercher.

## En pratique

```python
def meteo(ville: str) -> str:
    return f"12 degrés à {ville}"

OUTILS = {"meteo": meteo}
demande = {"name": "meteo", "input": {"ville": "Lyon"}}  # du modèle

if demande["name"] in OUTILS:            # liste blanche
    print(OUTILS[demande["name"]](**demande["input"]))
```

## Pièges courants

- Exécuter les arguments sans contrôle : le modèle peut se tromper, les valider et limiter les droits.
- Décrire l'outil en trois mots : le modèle l'appelle à tort, préciser quand l'utiliser et avec quoi.

## À retenir

- Le modèle choisit à partir du nom, de la description et du schéma.
- C'est votre code qui agit, donc qui contrôle.
