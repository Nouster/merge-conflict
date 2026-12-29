---
mot: SHARD
titre: "Shard (fragment d'un jeu de données ou d'un index)"
niveau: 3
voir_aussi: [REPLICA, LOADER]
docs:
  - titre: "Qdrant – Distributed deployment"
    url: https://qdrant.tech/documentation/operations/distributed_deployment/
defis:
  - affirmation: "Des fragments répartissent les données au lieu de les recopier."
    reponse: vrai
    explication: "Chacun n'en détient qu'une partie."
    phrase: "Un shard est **une partie des données, disjointe des autres, qu'on peut placer sur une autre machine**."
  - affirmation: "Ajouter des fragments protège contre la perte d'un nœud."
    reponse: faux
    explication: "La protection vient des copies."
    phrase: "Confondre fragmenter et répliquer : un fragment perdu sans copie emporte ses données, ajoutez des réplicas."
---

## Définition

Un shard est **une partie des données, disjointe des autres, qu'on peut placer sur une autre machine**. On fragmente quand un index vectoriel ou un jeu d'entraînement ne tient plus sur un seul nœud.

## Analogie

Une encyclopédie en plusieurs tomes : chacun ne contient qu'une tranche de l'alphabet.

## En pratique

```python
documents = [f"doc-{i}" for i in range(10)]
nb = 3

# chaque document tombe dans un seul fragment
fragments = [documents[i::nb] for i in range(nb)]
for numero, part in enumerate(fragments):
    print(numero, part)
```

## Pièges courants

- Confondre fragmenter et répliquer : un fragment perdu sans copie emporte ses données, ajoutez des réplicas.
- Choisir une clé très déséquilibrée : un fragment reçoit presque tout, vérifiez la répartition réelle.

## À retenir

- Fragmenter : découper.
- Une recherche peut devoir interroger tous les fragments puis fusionner.
