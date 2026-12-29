---
mot: SELF
titre: self
niveau: 1
voir_aussi: []
docs:
- titre: Documentation self
  url: https://docs.python.org/3/tutorial/classes.html
defis:
- affirmation: Python transmet automatiquement l'objet au premier paramètre d'une méthode d'instance.
  reponse: vrai
  explication: L'objet courant arrive en premier paramètre.
  phrase: L'objet courant arrive en premier paramètre.
- affirmation: Une méthode d'instance Python peut se passer de tout paramètre pour recevoir l'objet.
  reponse: faux
  explication: Python lève alors une erreur à l'appel.
  phrase: 'Oublier ce paramètre dans une méthode : Python lève alors une erreur à l''appel.'
---

## Définition

Nom donné en Python au **paramètre qui reçoit l'objet courant**. Il est écrit dans la signature, ce qui rend explicite l'objet manipulé.

## Analogie

Le mot « moi » sur un formulaire : chacun le lit et désigne sa propre personne.

## En pratique

```python
class Chien:
    def __init__(self, nom):
        self.nom = nom   # attribut de cet objet

print(Chien("Rex").nom)
```

## Pièges courants

- Oublier ce paramètre dans une méthode : Python lève alors une erreur à l'appel.
- Écrire nom = valeur pour créer un attribut : il faut préfixer par self.

## À retenir

- L'objet courant arrive en premier paramètre.
- Il n'est pas passé à la main à l'appel.
