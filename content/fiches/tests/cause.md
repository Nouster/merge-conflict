---
mot: CAUSE
titre: Cause d'un bug
niveau: 1
voir_aussi: [SYMPTOME, CORRECTIF, HYPOTHESE]
docs:
  - titre: Wikipédia – Cinq pourquoi
    url: https://fr.wikipedia.org/wiki/Cinq_pourquoi
defis:
  - affirmation: "La cause d'un bug est toujours sur la ligne où l'exception est levée."
    reponse: faux
    explication: "Elle est souvent plus haut, là où la valeur fausse est née."
    phrase: "On corrige la cause, pas le symptôme."
  - affirmation: "Un petit test unitaire qui échoue aide à localiser la cause."
    reponse: vrai
    explication: "Il couvre peu de code."
    phrase: "Un petit test qui échoue aide à localiser la cause."
---

## Définition

La **cause** est l'**origine réelle** d'un bug : la ligne, la donnée ou l'hypothèse fausse qui a produit le symptôme. On corrige la cause, pas le symptôme. La méthode des **cinq pourquoi** aide à remonter jusqu'à elle.

## Analogie

Une fuite d'eau au plafond : la tache est en bas, le tuyau percé est à l'étage.

## En Java

```java
class Commande {
    static String client(String nom) {
        return nom.trim();   // NullPointerException ici : symptôme…
    }
    static String lireNom() {
        return null;         // …la cause est ici : une valeur absente renvoyée sans prévenir
    }
}
```

## Pièges courants

- Croire que la cause est forcément sur la ligne de l'exception.
- Corriger le symptôme et considérer le bug réglé.

## À retenir

- On corrige la cause, pas le symptôme.
- Un petit test qui échoue aide à localiser la cause.
