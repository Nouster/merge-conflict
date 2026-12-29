---
mot: STATICS
titre: Membres static
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Membres static
  url: https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html
defis:
- affirmation: Un champ static existe en un seul exemplaire pour toute la classe.
  reponse: vrai
  explication: Un champ static est partagé.
  phrase: Un champ static est partagé.
- affirmation: Une méthode static peut lire un champ d'instance sans passer par un objet.
  reponse: faux
  explication: Il faut d'abord un objet.
  phrase: 'Lire un champ d''instance depuis une méthode static : il faut d''abord un objet.'
---

## Définition

Champs et méthodes **rattachés à la classe plutôt qu'à chaque objet**. Ils servent à ce qui est commun à toutes les instances.

## Analogie

L'horloge d'une salle de classe : une seule pour tous les élèves.

## En Java

```java
class Ticket {
    private static int compteur = 0; // partagé par tous les tickets
    final int numero;
    Ticket() { numero = ++compteur; }
}
```

## Pièges courants

- Lire un champ d'instance depuis une méthode static : il faut d'abord un objet.
- Croire que chaque objet a sa copie : un champ static est unique.

## À retenir

- Un champ static est partagé.
- On y accède par le nom de la classe.
