---
mot: CQS
titre: CQS
niveau: 1
voir_aussi: []
docs:
- titre: martinfowler.com
  url: https://martinfowler.com/bliki/CommandQuerySeparation.html
defis:
- affirmation: Modifier ou répondre.
  reponse: vrai
  explication: CQS sépare les commandes, qui modifient, des requêtes, qui répondent sans rien changer..
  phrase: Modifier ou répondre.
- affirmation: 'Bonne idée : modifier l''état dans un getter.'
  reponse: faux
  explication: Un simple affichage change les données.
  phrase: 'Modifier l''état dans un getter : un simple affichage change les données.'
---

## Définition

**CQS** sépare les commandes, qui modifient, des requêtes, qui répondent sans rien changer.

## Analogie

Lire l'heure ne doit pas régler la montre.

## En Java

```java
interface Pile<T> {
    int size();       // requête : ne change rien
    void add(T item); // commande : ne renvoie rien
}
```

## Pièges courants

- Modifier l'état dans un getter : un simple affichage change les données.
- Le confondre avec CQRS : ce dernier sépare des modèles entiers.

## À retenir

- Modifier ou répondre.
- Les requêtes sont sans effet.
