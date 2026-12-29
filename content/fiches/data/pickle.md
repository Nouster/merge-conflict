---
mot: PICKLE
titre: "pickle"
niveau: 3
voir_aussi: [SIGNATURE, SERVE]
docs:
  - titre: "Python – pickle"
    url: https://docs.python.org/3/library/pickle.html
  - titre: "scikit-learn – Model persistence"
    url: https://scikit-learn.org/stable/model_persistence.html
defis:
  - affirmation: "Charger un fichier pickle peut exécuter du code."
    reponse: vrai
    explication: "Le format peut appeler des fonctions."
    phrase: "Charger un pickle d'origine inconnue : il peut exécuter du code arbitraire, ne chargez que vos propres fichiers ou choisissez un format sans code."
  - affirmation: "Un modèle picklé se recharge sans risque avec n'importe quelle version de la bibliothèque."
    reponse: faux
    explication: "Les versions doivent correspondre."
    phrase: "Changer de version entre sauvegarde et chargement : le modèle peut casser ou se comporter autrement, figez les dépendances."
---

## Définition

Le module `pickle` **sérialise un objet Python en octets pour le reconstruire plus tard**. Pratique pour sauver un modèle, il n'est ni portable vers d'autres langages ni sûr face à un fichier inconnu.

## Analogie

Un meuble démonté avec ses instructions : encore faut-il faire confiance à celui qui les a écrites.

## En pratique

```python
import pickle

modele = {"seuil": 0.7, "classes": ["ok", "spam"]}
octets = pickle.dumps(modele, protocol=pickle.HIGHEST_PROTOCOL)

copie = pickle.loads(octets)  # sources de confiance uniquement
print(copie == modele, copie is modele)
```

## Pièges courants

- Charger un pickle d'origine inconnue : il peut exécuter du code arbitraire, ne chargez que vos propres fichiers ou choisissez un format sans code.
- Changer de version entre sauvegarde et chargement : le modèle peut casser ou se comporter autrement, figez les dépendances.

## À retenir

- `dumps` écrit, `loads` relit.
- Jamais sur un fichier non fiable.
