---
mot: EAGER
titre: EAGER
niveau: 2
voir_aussi: [ORM, JOINTURE, NPLUSUN]
docs:
  - titre: Documentation SQLAlchemy – chargement des relations
    url: https://docs.sqlalchemy.org/en/20/orm/queryguide/relationships.html
defis:
  - affirmation: "« Le chargement eager attend qu'on lise la donnée liée pour la charger. »"
    reponse: faux
    explication: "C'est le contraire : eager charge tout de suite, lazy attend."
    phrase: "Le chargement eager charge les données liées tout de suite, dès la lecture de l'objet."
  - affirmation: "« Le chargement eager peut ramener beaucoup de lignes inutiles. »"
    reponse: vrai
    explication: "Il charge les liés même quand on ne les lit pas."
    phrase: "Le chargement eager peut ramener beaucoup de lignes inutiles."
---

## Définition

Un **chargement eager** (« impatient ») fait venir les objets **liés** tout de suite, avec l'objet principal. À l'inverse, le chargement **lazy** attend la première lecture. L'ORM applique l'une de ces stratégies à chaque relation.

## Analogie

Commander un repas : en eager, le serveur apporte le dessert en même temps ; en lazy, il ne l'apporte que si on le demande.

## En pratique

```text
# SQLAlchemy (Python)
class Commande(Base):
    __tablename__ = "commande"
    lignes = relationship("Ligne", lazy="joined")  # eager : lignes chargées avec la commande
```

## Pièges courants

- Le chargement eager peut ramener beaucoup de lignes inutiles. Tout est chargé, même sans lecture.
- Mettre eager partout : chaque lecture charge alors tout l'arbre des relations.

## À retenir

- Le chargement eager charge les données liées tout de suite, dès la lecture de l'objet.
- Le lazy charge à la première utilisation ; le bon choix dépend de l'usage.
- Un chargement lazy dans une boucle produit le problème N+1 : une requête par objet.
