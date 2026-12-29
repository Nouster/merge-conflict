---
mot: POJO
titre: POJO
niveau: 1
voir_aussi: []
docs:
- titre: martinfowler.com
  url: https://martinfowler.com/bliki/POJO.html
defis:
- affirmation: Objet Java ordinaire.
  reponse: vrai
  explication: Un POJO est un objet Java ordinaire, libre de toute contrainte de framework..
  phrase: Objet Java ordinaire.
- affirmation: 'Bonne idée : le confondre avec un JavaBean.'
  reponse: faux
  explication: Ce dernier impose constructeur vide et accesseurs.
  phrase: 'Le confondre avec un JavaBean : ce dernier impose constructeur vide et accesseurs.'
---

## Définition

Un **POJO** est un objet Java ordinaire, libre de toute contrainte de framework.

## Analogie

Une tenue de tous les jours, sans uniforme.

## En Java

```java
class Client {
  private String nom; // rien d'imposé par un framework
}
```

## Pièges courants

- Le confondre avec un JavaBean : ce dernier impose constructeur vide et accesseurs.
- Y voir un objet sans comportement : il peut porter de la logique métier.

## À retenir

- Objet Java ordinaire.
- Aucune dépendance imposée.
